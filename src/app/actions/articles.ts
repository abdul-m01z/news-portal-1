"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { HttpError } from "@/lib/api";
import { createArticle, deleteArticle, updateArticle } from "@/lib/articles";
import { requireSession } from "@/lib/session";
import { articleSchema, parse } from "@/lib/validation";
import type { ActionState } from "@/types/action";

// A checkbox is "on" when ticked and missing when not.
const readForm = (formData: FormData) =>
  parse(articleSchema, { ...Object.fromEntries(formData), featured: formData.get("featured") === "on" });

export async function createArticleAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const user = await requireSession("ADMIN");
    await createArticle(readForm(formData), user);
  } catch (e) {
    if (e instanceof HttpError) return { error: e.message };
    throw e;
  }
  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function updateArticleAction(id: string, _prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireSession("ADMIN");
    await updateArticle(id, readForm(formData));
  } catch (e) {
    if (e instanceof HttpError) return { error: e.message };
    throw e;
  }
  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function deleteArticleAction(id: string) {
  await requireSession("ADMIN");
  await deleteArticle(id);
  revalidatePath("/", "layout");
}
