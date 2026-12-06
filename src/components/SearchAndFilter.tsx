import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface SearchAndFilterProps {
  articles: Article[];
  categories: string[];
  values: { q?: string; category?: string; sort: string };
  total: number;
  page: number;
  pages: number;
}

const field = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-600";

// A plain GET form: the search runs on the server through the URL query string.
export default function SearchAndFilter({ articles, categories, values, total, page, pages }: SearchAndFilterProps) {
  function pageHref(target: number) {
    const params = new URLSearchParams();
    if (values.q) params.set("q", values.q);
    if (values.category) params.set("category", values.category);
    params.set("sort", values.sort);
    params.set("page", String(target));
    return `/articles?${params}`;
  }

  return (
    <div>
      <form method="get" action="/articles" className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_200px_170px_auto]">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Search articles</span>
          <input name="q" defaultValue={values.q} placeholder="Search by title or keyword..." className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Category</span>
          <select name="category" defaultValue={values.category ?? ""} className={field}>
            <option value="">All</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Sort by</span>
          <select name="sort" defaultValue={values.sort} className={field}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
        <button type="submit" className="self-end rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-800">Search</button>
      </form>

      <p className="mb-5 text-sm text-slate-500">{total} article(s) found</p>
      {articles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
          No articles match your search. Try another keyword or category.
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm font-semibold">
          {page > 1 && <Link href={pageHref(page - 1)} className="text-amber-800 hover:text-amber-950">← Previous</Link>}
          <span className="text-slate-500">Page {page} of {pages}</span>
          {page < pages && <Link href={pageHref(page + 1)} className="text-amber-800 hover:text-amber-950">Next →</Link>}
        </nav>
      )}
    </div>
  );
}
