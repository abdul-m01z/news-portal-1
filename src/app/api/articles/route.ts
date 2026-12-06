import { NextResponse } from "next/server";
import { readJson, withErrors } from "@/lib/api";
import { createArticle, getArticles } from "@/lib/articles";
import { requireSession } from "@/lib/session";
import { articleSchema, listQuerySchema, parse } from "@/lib/validation";

// GET /api/articles?q=&category=&sort=&page=&limit=   (public)
export const GET = withErrors(async (req) => {
  const query = parse(listQuerySchema, Object.fromEntries(req.nextUrl.searchParams));
  const { articles, total, page, pages } = await getArticles(query);
  return NextResponse.json({ data: articles, total, page, pages });
});

// POST /api/articles   (ADMIN)
export const POST = withErrors(async (req) => {
  const user = await requireSession("ADMIN");
  const data = parse(articleSchema, await readJson(req));
  return NextResponse.json(await createArticle(data, user), { status: 201 });
});
