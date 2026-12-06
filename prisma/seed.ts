import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { articles } from "./seed-data";

const prisma = new PrismaClient();

async function main() {
  // Start clean so the seed can be re-run safely.
  await prisma.bookmark.deleteMany();
  await prisma.article.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: { name: "Admin", email: "admin@test.com", password: await bcrypt.hash("Admin@123", 10), role: "ADMIN" }
  });
  const user = await prisma.user.create({
    data: { name: "Test User", email: "user@test.com", password: await bcrypt.hash("User@123", 10), role: "USER" }
  });

  const names = [...new Set(articles.map((a) => a.category))];
  const categories = new Map<string, string>();
  for (const name of names) categories.set(name, (await prisma.category.create({ data: { name } })).id);

  for (const a of articles) {
    const tags = [a.category.toLowerCase(), ...(a.featured ? ["top-story"] : [])];
    await prisma.article.create({
      data: {
        title: a.title,
        excerpt: a.excerpt,
        content: a.content.join("\n\n"),
        byline: a.author,
        image: a.image,
        featured: a.featured ?? false,
        readTime: a.readTime,
        publishedAt: new Date(a.publishedAt),
        categoryId: categories.get(a.category)!,
        authorId: admin.id,
        tags: { connectOrCreate: tags.map((name) => ({ where: { name }, create: { name } })) }
      }
    });
  }

  // A couple of bookmarks for the test user.
  const first = await prisma.article.findMany({ take: 2, orderBy: { publishedAt: "desc" } });
  for (const article of first) await prisma.bookmark.create({ data: { userId: user.id, articleId: article.id } });

  const counts = await Promise.all([
    prisma.user.count(), prisma.category.count(), prisma.tag.count(), prisma.article.count(), prisma.bookmark.count()
  ]);
  console.log(`Seeded: ${counts[0]} users, ${counts[1]} categories, ${counts[2]} tags, ${counts[3]} articles, ${counts[4]} bookmarks`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
