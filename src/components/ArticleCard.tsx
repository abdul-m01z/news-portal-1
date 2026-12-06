import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types/article";
import CategoryBadge from "@/components/CategoryBadge";
import BookmarkButton from "@/components/BookmarkButton";

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

export default function ArticleCard({ article, compact = false }: ArticleCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/articles/${article.id}`} className="relative block aspect-[16/9] overflow-hidden bg-slate-100">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <CategoryBadge category={article.category} />
          <BookmarkButton articleId={article.id} />
        </div>
        <Link href={`/articles/${article.id}`}>
          <h3 className={`mt-4 font-serif font-bold leading-snug text-slate-950 group-hover:text-amber-800 ${compact ? "text-lg" : "text-xl"}`}>
            {article.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>{article.author}</span>
          <span>{article.readTime} min read</span>
        </div>
      </div>
    </article>
  );
}