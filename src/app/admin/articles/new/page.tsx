import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ArticleForm from "@/components/ArticleForm";
import { createArticleAction } from "@/app/actions/articles";
import { getCategories } from "@/lib/articles";
import { requirePageUser } from "@/lib/session";

export const metadata: Metadata = { title: "New article" };

export default async function NewArticlePage() {
  await requirePageUser("ADMIN");
  const categories = await getCategories();

  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Administrator" title="New article" />
      <ArticleForm action={createArticleAction} categories={categories} submitLabel="Publish article" />
    </Container>
  );
}
