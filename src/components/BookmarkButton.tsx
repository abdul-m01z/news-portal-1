"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import { useBookmarks } from "@/components/BookmarkProvider";
import { toggleBookmarkAction } from "@/app/actions/bookmarks";

interface BookmarkButtonProps {
  articleId: string;
}

const style =
  "rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-800";

export default function BookmarkButton({ articleId }: BookmarkButtonProps) {
  const { ids, loggedIn } = useBookmarks();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const saved = ids.includes(articleId);

  if (!loggedIn) {
    return (
      <Link href={`/login?callbackUrl=${encodeURIComponent(pathname)}`} className={style}>
        ☆ Save
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => toggleBookmarkAction(articleId))}
      aria-pressed={saved}
      aria-label={saved ? "Remove bookmark" : "Add bookmark"}
      className={`${style} disabled:opacity-50`}
    >
      {saved ? "★ Saved" : "☆ Save"}
    </button>
  );
}
