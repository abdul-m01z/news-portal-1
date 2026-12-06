import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CategoryBadge from "@/components/CategoryBadge";
import BookmarkButton from "@/components/BookmarkButton";
import ArticleGrid from "@/components/ArticleGrid";
import { getArticleById, getArticles } from "@/lib/articles";

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticleById(id);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = await getArticleById(id);
  if (!article) notFound();

  const { articles } = await getArticles({ category: article.category, limit: 4 });
  const related = articles.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <Container className="py-12">
      <Link href="/articles" className="text-sm font-semibold text-amber-800 hover:text-amber-950">← Back to articles</Link>
      <article className="mx-auto mt-7 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3">
          <CategoryBadge category={article.category} />
          <span className="text-sm text-slate-500">{article.publishedAt} · {article.readTime} min read</span>
        </div>
        <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">{article.title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{article.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-y border-slate-200 py-4 text-sm">
          <span className="font-semibold">{article.author}</span>
          <BookmarkButton articleId={article.id} />
        </div>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100">
          <Image src={article.image} alt="" fill priority sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
        </div>
        <div className="mt-9">
          {article.content.map((paragraph, index) => <p key={index} className="mb-5 text-lg leading-8 text-slate-700">{paragraph}</p>)}
        </div>
        {article.tags && article.tags.length > 0 && (
          <p className="mt-6 text-sm text-slate-500">Tags: {article.tags.map((tag) => `#${tag}`).join(" ")}</p>
        )}
      </article>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-serif text-3xl font-bold">More in {article.category}</h2>
          <ArticleGrid articles={related} compact />
        </section>
      )}
    </Container>
  );
}