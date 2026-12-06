import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ArticleGrid from "@/components/ArticleGrid";
import EmptyState from "@/components/EmptyState";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: { absolute: "Home | The Daily Chronicle" },
  description: "Discover the latest stories and editor's picks from The Daily Chronicle."
};

export default async function HomePage() {
  const { articles } = await getArticles({ limit: 7 });
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const latest = featured ? articles.filter((article) => article.id !== featured.id).slice(0, 6) : [];

  return (
    <>
      <section className="bg-slate-950 py-14 text-white sm:py-20">
        <Container>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">Independent student news portal</p>
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">Stories that keep you <span className="text-amber-400">informed.</span></h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-300">Explore thoughtful coverage of technology, Pakistan, business, science, sports and the world around us.</p>
          <Link href="/articles" className="mt-8 inline-flex rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400">Explore all articles</Link>
        </Container>
      </section>

      {!featured ? (
        <Container className="py-14"><EmptyState title="No articles yet" message="Run the seed script or ask an admin to publish the first story." /></Container>
      ) : (<>
      <Container className="py-14">
        <SectionHeading eyebrow="Editor's pick" title="Top story" />
        <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white md:grid-cols-2">
          <div className="relative min-h-64 bg-slate-100">
            <Image src={featured.image} alt="" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-sm font-semibold text-amber-800">{featured.category} · {featured.readTime} min read</p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight">{featured.title}</h2>
            <p className="mt-4 leading-7 text-slate-600">{featured.excerpt}</p>
            <Link href={`/articles/${featured.id}`} className="mt-7 font-semibold text-amber-800 hover:text-amber-950">Read full story →</Link>
          </div>
        </article>
      </Container>

      <Container className="pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Fresh updates" title="Latest stories" description="A selection of recent stories from our editorial desk." />
          <Link href="/articles" className="mb-7 text-sm font-semibold text-amber-800">View all →</Link>
        </div>
        <ArticleGrid articles={latest} />
      </Container>
      </>)}
    </>
  );
}