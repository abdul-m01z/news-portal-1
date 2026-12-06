import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import { deleteArticleAction } from "@/app/actions/articles";
import { getArticles } from "@/lib/articles";
import { requirePageUser } from "@/lib/session";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminPage() {
  await requirePageUser("ADMIN");
  const { articles, total } = await getArticles({ limit: 50 });

  return (
    <Container className="py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading as="h1" eyebrow="Administrator" title="Manage articles" description={`${total} article(s) in the database.`} />
        <Link href="/admin/articles/new" className="mb-7 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400">New article</Link>
      </div>
      {articles.length === 0 ? (
        <EmptyState message="No articles yet." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr><th className="p-4">Title</th><th className="p-4">Category</th><th className="p-4">Date</th><th className="p-4">Actions</th></tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id} className="border-b border-slate-100 last:border-0">
                  <td className="p-4 font-semibold">
                    <Link href={`/articles/${article.id}`} className="hover:text-amber-800">{article.title}</Link>
                  </td>
                  <td className="p-4">{article.category}</td>
                  <td className="p-4">{article.publishedAt}</td>
                  <td className="flex gap-4 p-4">
                    <Link href={`/admin/articles/${article.id}/edit`} className="font-semibold text-amber-800">Edit</Link>
                    <form action={deleteArticleAction.bind(null, article.id)}>
                      <button type="submit" className="font-semibold text-red-700">Delete</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}
