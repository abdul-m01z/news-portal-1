import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ArticleForm from "@/components/ArticleForm";
import { updateArticleAction } from "@/app/actions/articles";
import { getArticleById, getCategories } from "@/lib/articles";
import { requirePageUser } from "@/lib/session";

export const metadata: Metadata = { title: "Edit article" };

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePageUser("ADMIN");
  const { id } = await params;
  const [article, categories] = await Promise.all([getArticleById(id), getCategories()]);
  if (!article) notFound();

  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Administrator" title="Edit article" />
      <ArticleForm action={updateArticleAction.bind(null, id)} categories={categories} article={article} submitLabel="Save changes" />
    </Container>
  );
}
