"use client";

import { useActionState } from "react";
import type { Article } from "@/types/article";
import type { ActionState } from "@/types/action";

interface ArticleFormProps {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  categories: { id: string; name: string }[];
  article?: Article;
  submitLabel: string;
}

// Used by both "new article" and "edit article" (admin only).
export default function ArticleForm({ action, categories, article, submitLabel }: ArticleFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} noValidate className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-semibold">Title</label>
        <input id="title" name="title" defaultValue={article?.title} className="form-input" />
      </div>
      <div>
        <label htmlFor="excerpt" className="mb-1 block text-sm font-semibold">Excerpt</label>
        <input id="excerpt" name="excerpt" defaultValue={article?.excerpt} className="form-input" />
      </div>
      <div>
        <label htmlFor="categoryId" className="mb-1 block text-sm font-semibold">Category</label>
        <select id="categoryId" name="categoryId" defaultValue={article?.categoryId ?? ""} className="form-input">
          <option value="" disabled>Select a category</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="content" className="mb-1 block text-sm font-semibold">Content (separate paragraphs with a blank line)</label>
        <textarea id="content" name="content" rows={10} defaultValue={article?.content.join("\n\n")} className="form-input resize-y" />
      </div>
      <div>
        <label htmlFor="tags" className="mb-1 block text-sm font-semibold">Tags (comma separated, max 5)</label>
        <input id="tags" name="tags" defaultValue={article?.tags?.join(", ")} className="form-input" />
      </div>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" name="featured" defaultChecked={article?.featured} /> Featured top story
      </label>
      {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      <button type="submit" disabled={pending} className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800 disabled:opacity-50">
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
