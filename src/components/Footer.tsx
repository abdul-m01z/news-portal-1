import Link from "next/link";
import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 py-10 text-slate-300">
      <Container className="flex flex-col justify-between gap-5 sm:flex-row">
        <div>
          <p className="font-serif text-xl font-bold text-white">The Daily Chronicle.</p>
          <p className="mt-2 text-sm text-slate-400">A student-built news portal.</p>
        </div>
        <div className="flex gap-5 text-sm">
          <Link href="/articles" className="hover:text-white">Articles</Link>
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </div>
        <p className="text-xs text-slate-500">© 2026 The Daily Chronicle</p>
      </Container>
    </footer>
  );
}