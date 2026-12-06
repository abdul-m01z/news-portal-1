import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SearchAndFilter from "@/components/SearchAndFilter";
import { getArticles, getCategories } from "@/lib/articles";
import { listQuerySchema } from "@/lib/validation";

export const metadata: Metadata = {
  title: "All Articles",
  description: "Search, filter and browse all articles published by The Daily Chronicle."
};

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const single = Object.fromEntries(Object.entries(raw).filter(([, v]) => typeof v === "string"));
  // Bad query values fall back to the defaults instead of breaking the page.
  const parsed = listQuerySchema.safeParse(single);
  const query = parsed.success ? parsed.data : listQuerySchema.parse({});

  const [{ articles, total, page, pages }, categories] = await Promise.all([
    getArticles({ ...query, limit: 9 }),
    getCategories()
  ]);

  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="The newsroom" title="All articles" description="Find a story by keyword, browse a category or change the publication order." />
      <SearchAndFilter
        articles={articles}
        categories={categories.map((c) => c.name)}
        values={{ q: query.q, category: query.category, sort: query.sort }}
        total={total}
        page={page}
        pages={pages}
      />
    </Container>
  );
}
