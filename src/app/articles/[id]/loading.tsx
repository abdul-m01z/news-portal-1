import Container from "@/components/Container";

export default function ArticleLoading() {
  return (
    <Container className="animate-pulse py-14">
      <div className="h-4 w-32 rounded bg-slate-200" />
      <div className="mt-8 h-12 max-w-3xl rounded bg-slate-200" />
      <div className="mt-4 h-5 max-w-xl rounded bg-slate-200" />
      <div className="mt-8 aspect-[16/9] rounded-2xl bg-slate-200" />
      <div className="mt-8 space-y-3">
        <div className="h-4 rounded bg-slate-200" />
        <div className="h-4 rounded bg-slate-200" />
        <div className="h-4 w-4/5 rounded bg-slate-200" />
      </div>
    </Container>
  );
}