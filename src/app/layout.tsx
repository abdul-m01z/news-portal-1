import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookmarkProvider } from "@/components/BookmarkProvider";
import { auth } from "@/auth";
import { getBookmarkIds } from "@/lib/articles";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Daily Chronicle",
    template: "%s | The Daily Chronicle"
  },
  description: "Read the latest stories across world news, Pakistan, technology, business, science, sports and culture."
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  const ids = session?.user ? await getBookmarkIds(session.user.id) : [];

  return (
    <html lang="en">
      <body>
        <BookmarkProvider ids={ids} loggedIn={!!session?.user}>
          <Header />
          <main className="min-h-[65vh]">{children}</main>
          <Footer />
        </BookmarkProvider>
      </body>
    </html>
  );
}