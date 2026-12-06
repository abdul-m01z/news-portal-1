import { NextResponse } from "next/server";
import { HttpError, readJson, withErrors } from "@/lib/api";
import { deleteArticle, getArticleById, updateArticle } from "@/lib/articles";
import { requireSession } from "@/lib/session";
import { articleSchema, parse } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/articles/:id   (public)
export const GET = withErrors(async (_req, { params }: Ctx) => {
  const article = await getArticleById((await params).id);
  if (!article) throw new HttpError(404, "Article not found");
  return NextResponse.json(article);
});

// PUT /api/articles/:id   (ADMIN)
export const PUT = withErrors(async (req, { params }: Ctx) => {
  await requireSession("ADMIN");
  const data = parse(articleSchema, await readJson(req));
  return NextResponse.json(await updateArticle((await params).id, data));
});

// DELETE /api/articles/:id   (ADMIN)
export const DELETE = withErrors(async (_req, { params }: Ctx) => {
  await requireSession("ADMIN");
  await deleteArticle((await params).id);
  return NextResponse.json({ message: "Article deleted" });
});
