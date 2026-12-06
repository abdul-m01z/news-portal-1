"use client";

import Container from "@/components/Container";

// Friendly error page: the real error is only logged, never shown to the visitor.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">Something went wrong</p>
      <h1 className="mt-4 font-serif text-4xl font-bold">We could not load this page.</h1>
      <p className="mt-3 text-slate-600">Please try again in a moment.</p>
      <button onClick={reset} className="mt-7 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800">Try again</button>
    </Container>
  );
}
