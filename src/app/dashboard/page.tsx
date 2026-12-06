import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ArticleGrid from "@/components/ArticleGrid";
import EmptyState from "@/components/EmptyState";
import { getBookmarks } from "@/lib/articles";
import { requirePageUser } from "@/lib/session";

export const metadata: Metadata = { title: "My Bookmarks" };

export default async function DashboardPage() {
  const user = await requirePageUser();
  const bookmarks = await getBookmarks(user.id); // only this user's bookmarks

  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow={`Signed in as ${user.name}`} title="Your bookmarks" description="Stories you saved for later. Use the Saved button on a card to remove it." />
      {bookmarks.length === 0 ? (
        <EmptyState title="No bookmarks yet" message="Use the Save button on any article to add it to this list." />
      ) : (
        <ArticleGrid articles={bookmarks.map((b) => b.article)} />
      )}
    </Container>
  );
}
