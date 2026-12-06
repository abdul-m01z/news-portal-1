import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/api";
import type { Article } from "@/types/article";
import type { ArticleInput, listQuerySchema } from "@/lib/validation";
import type { z } from "zod";

// Data access layer: pages, Server Actions and API routes all use these functions.

const include = { category: true, tags: true } satisfies Prisma.ArticleInclude;
type ArticleRow = Prisma.ArticleGetPayload<{ include: typeof include }>;

const isObjectId = (id: string) => /^[0-9a-f]{24}$/i.test(id);

// Database row -> the Article shape the existing components already use.
function toArticle(a: ArticleRow): Article {
  return {
    id: a.id,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content.split(/\n{2,}/),
    category: a.category.name,
    categoryId: a.categoryId,
    author: a.byline,
    publishedAt: a.publishedAt.toISOString().slice(0, 10),
    readTime: a.readTime,
    image: a.image,
    featured: a.featured,
    tags: a.tags.map((t) => t.name)
  };
}

export async function getArticles(query: Partial<z.output<typeof listQuerySchema>> = {}) {
  const { q, category, sort = "newest", page = 1, limit = 10 } = query;
  const where: Prisma.ArticleWhereInput = {};
  if (category) where.category = { name: category };
  if (q) {
    const contains = { contains: q, mode: "insensitive" as const };
    where.OR = [{ title: contains }, { excerpt: contains }, { byline: contains }];
  }
  const [rows, total] = await Promise.all([
    prisma.article.findMany({
      where,
      include,
      orderBy: { publishedAt: sort === "oldest" ? "asc" : "desc" },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.article.count({ where })
  ]);
  return { articles: rows.map(toArticle), total, page, pages: Math.max(1, Math.ceil(total / limit)) };
}

export const getArticleById = cache(async (id: string): Promise<Article | null> => {
  if (!isObjectId(id)) return null;
  const row = await prisma.article.findUnique({ where: { id }, include });
  return row ? toArticle(row) : null;
});

export function getCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

const readTimeOf = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
const tagOps = (tags: string[]) => tags.map((name) => ({ where: { name }, create: { name } }));

async function assertCategory(id: string) {
  if (!(await prisma.category.findUnique({ where: { id }, select: { id: true } }))) {
    throw new HttpError(400, "Category not found");
  }
}

export async function createArticle(data: ArticleInput, author: { id: string; name?: string | null }) {
  await assertCategory(data.categoryId);
  const row = await prisma.article.create({
    data: {
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      featured: data.featured,
      readTime: readTimeOf(data.content),
      byline: author.name ?? "Chronicle Desk",
      ...(data.image ? { image: data.image } : {}),
      categoryId: data.categoryId,
      authorId: author.id,
      tags: { connectOrCreate: tagOps(data.tags) }
    },
    include
  });
  return toArticle(row);
}

export async function updateArticle(id: string, data: ArticleInput) {
  if (!isObjectId(id) || !(await prisma.article.findUnique({ where: { id }, select: { id: true } }))) {
    throw new HttpError(404, "Article not found");
  }
  await assertCategory(data.categoryId);
  await prisma.article.update({ where: { id }, data: { tags: { set: [] } } }); // reset, then re-add below
  const row = await prisma.article.update({
    where: { id },
    data: {
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      featured: data.featured,
      readTime: readTimeOf(data.content),
      ...(data.image ? { image: data.image } : {}),
      categoryId: data.categoryId,
      tags: { connectOrCreate: tagOps(data.tags) }
    },
    include
  });
  return toArticle(row);
}

export async function deleteArticle(id: string) {
  if (!isObjectId(id) || !(await prisma.article.findUnique({ where: { id }, select: { id: true } }))) {
    throw new HttpError(404, "Article not found");
  }
  await prisma.article.delete({ where: { id } }); // bookmarks are removed by onDelete: Cascade
}

// ---- Bookmarks (always scoped to the logged-in user) ----

export async function getBookmarkIds(userId: string) {
  const rows = await prisma.bookmark.findMany({ where: { userId }, select: { articleId: true } });
  return rows.map((r) => r.articleId);
}

export async function getBookmarks(userId: string) {
  const rows = await prisma.bookmark.findMany({
    where: { userId },
    include: { article: { include } },
    orderBy: { createdAt: "desc" }
  });
  return rows.map((r) => ({ id: r.id, createdAt: r.createdAt, article: toArticle(r.article) }));
}

// Returns the bookmark only if it belongs to the user: 404 if missing, 403 if someone else's.
export async function getOwnBookmark(userId: string, id: string) {
  if (!isObjectId(id)) throw new HttpError(404, "Bookmark not found");
  const bookmark = await prisma.bookmark.findUnique({ where: { id }, include: { article: { include } } });
  if (!bookmark) throw new HttpError(404, "Bookmark not found");
  if (bookmark.userId !== userId) throw new HttpError(403, "This bookmark belongs to another user");
  return { id: bookmark.id, createdAt: bookmark.createdAt, article: toArticle(bookmark.article) };
}

export async function addBookmark(userId: string, articleId: string) {
  if (!isObjectId(articleId) || !(await prisma.article.findUnique({ where: { id: articleId }, select: { id: true } }))) {
    throw new HttpError(404, "Article not found");
  }
  const where = { userId_articleId: { userId, articleId } };
  const existing = await prisma.bookmark.findUnique({ where });
  if (existing) return { id: existing.id, created: false };
  const bookmark = await prisma.bookmark.create({ data: { userId, articleId } });
  return { id: bookmark.id, created: true };
}

export async function removeBookmark(userId: string, id: string) {
  await getOwnBookmark(userId, id); // ownership check
  await prisma.bookmark.delete({ where: { id } });
}

export async function toggleBookmark(userId: string, articleId: string) {
  const existing = isObjectId(articleId)
    ? await prisma.bookmark.findUnique({ where: { userId_articleId: { userId, articleId } } })
    : null;
  if (existing) await prisma.bookmark.delete({ where: { id: existing.id } });
  else await addBookmark(userId, articleId);
}
