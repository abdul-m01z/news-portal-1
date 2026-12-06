import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">404 error</p>
      <h1 className="mt-4 font-serif text-4xl font-bold">This story could not be found.</h1>
      <p className="mt-3 text-slate-600">The article may have been moved or the link may be incorrect.</p>
      <Link href="/articles" className="mt-7 inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800">Browse articles</Link>
    </Container>
  );
}