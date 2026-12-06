import Container from "@/components/Container";

export default function DashboardLoading() {
  return (
    <Container className="animate-pulse py-14">
      <div className="h-10 w-64 rounded bg-slate-200" />
      <div className="mt-8 h-24 rounded-2xl bg-slate-200" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-72 rounded-2xl bg-slate-200" />)}
      </div>
    </Container>
  );
}
