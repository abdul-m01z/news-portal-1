import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about The Daily Chronicle and its student editorial project."
};

export default function AboutPage() {
  return (
    <Container className="py-14">
      <SectionHeading as="h1" eyebrow="Who we are" title="About The Daily Chronicle" description="A simple, student-built publication experience focused on clear and accessible news." />
      <div className="max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
        <p>The Daily Chronicle is a frontend news portal developed as part of CS4032 Web Programming. It brings stories from several categories into one clean, responsive reading experience.</p>
        <p>The portal is a full-stack Next.js application. Articles, categories and bookmarks are stored in MongoDB through Prisma, readers can register and log in, and administrators manage the articles.</p>
        <p>Our goal is to keep the interface easy to navigate and the codebase organized so that future features can be added without rebuilding the foundation.</p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[["15+", "Seeded articles"], ["2", "User roles"], ["MongoDB", "Database"]].map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="font-serif text-3xl font-bold text-amber-800">{value}</p>
            <p className="mt-1 text-sm text-slate-600">{label}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}