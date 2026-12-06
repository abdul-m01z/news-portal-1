import { NextResponse } from "next/server";
import { z } from "zod";
import { readJson, withErrors } from "@/lib/api";
import { addBookmark, getBookmarks } from "@/lib/articles";
import { requireSession } from "@/lib/session";
import { parse } from "@/lib/validation";

// GET /api/bookmarks   (USER or ADMIN: own bookmarks only)
export const GET = withErrors(async () => {
  const user = await requireSession();
  return NextResponse.json(await getBookmarks(user.id));
});

// POST /api/bookmarks  { "articleId": "..." }   (logged in)
export const POST = withErrors(async (req) => {
  const user = await requireSession();
  const { articleId } = parse(z.object({ articleId: z.string("articleId is required") }), await readJson(req));
  const { id, created } = await addBookmark(user.id, articleId);
  return NextResponse.json({ id }, { status: created ? 201 : 200 });
});
