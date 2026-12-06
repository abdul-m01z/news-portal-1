"use server";

import { revalidatePath } from "next/cache";
import { toggleBookmark } from "@/lib/articles";
import { requireSession } from "@/lib/session";

// Adds the bookmark if missing, removes it if present. Always for the logged-in user.
export async function toggleBookmarkAction(articleId: string) {
  const user = await requireSession();
  await toggleBookmark(user.id, articleId);
  revalidatePath("/", "layout");
}
