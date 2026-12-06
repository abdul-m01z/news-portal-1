import Link from "next/link";
import Container from "@/components/Container";

export const metadata = { title: "Access denied" };

export default function ForbiddenPage() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">403 error</p>
      <h1 className="mt-4 font-serif text-4xl font-bold">You are not allowed to view this page.</h1>
      <p className="mt-3 text-slate-600">This area is only available to administrators.</p>
      <Link href="/" className="mt-7 inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800">Back to home</Link>
    </Container>
  );
}
