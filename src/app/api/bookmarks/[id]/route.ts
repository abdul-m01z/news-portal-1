import { NextResponse } from "next/server";
import { withErrors } from "@/lib/api";
import { getOwnBookmark, removeBookmark } from "@/lib/articles";
import { requireSession } from "@/lib/session";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/bookmarks/:id   (owner only: 403 for someone else's bookmark)
export const GET = withErrors(async (_req, { params }: Ctx) => {
  const user = await requireSession();
  return NextResponse.json(await getOwnBookmark(user.id, (await params).id));
});

// DELETE /api/bookmarks/:id   (owner only)
export const DELETE = withErrors(async (_req, { params }: Ctx) => {
  const user = await requireSession();
  await removeBookmark(user.id, (await params).id);
  return NextResponse.json({ message: "Bookmark removed" });
});
