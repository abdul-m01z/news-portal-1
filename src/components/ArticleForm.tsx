"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import type { Article } from "@/types/article";
import type { ActionState } from "@/types/action";

interface ArticleFormProps {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  categories: { id: string; name: string }[];
  article?: Article;
  submitLabel: string;
}

const DEFAULT_IMAGE = "/images/news-placeholder.svg";

// Used by both "new article" and "edit article" (admin only).
export default function ArticleForm({ action, categories, article, submitLabel }: ArticleFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const [imageUrl, setImageUrl] = useState(article?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadError(data.error ?? "Upload failed");
        return;
      }
      setImageUrl(data.url);
    } catch {
      setUploadError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form action={formAction} noValidate className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <input type="hidden" name="image" value={imageUrl} />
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
        <label htmlFor="coverImage" className="mb-1 block text-sm font-semibold">Cover Image (optional, uploaded to Cloudinary)</label>
        <div className="flex flex-wrap items-center gap-4">
          <input
            id="coverImage"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={uploading}
            className="block text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-amber-800"
          />
          {imageUrl && imageUrl !== DEFAULT_IMAGE && (
            <button
              type="button"
              onClick={() => setImageUrl(DEFAULT_IMAGE)}
              className="text-xs font-semibold text-red-700 hover:underline"
            >
              Reset to default
            </button>
          )}
        </div>
        {uploading && <p className="mt-2 text-xs text-slate-500">Uploading image...</p>}
        {uploadError && <p role="alert" className="mt-2 text-xs text-red-700">{uploadError}</p>}
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Article cover preview"
            className="mt-3 h-36 w-64 rounded-xl border border-slate-200 object-cover"
          />
        )}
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
      <button type="submit" disabled={pending || uploading} className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800 disabled:opacity-50">
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
