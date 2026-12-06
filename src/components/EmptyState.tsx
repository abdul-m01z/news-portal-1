interface EmptyStateProps {
  title?: string;
  message: string;
}

export default function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      {title && <p className="font-serif text-2xl font-bold">{title}</p>}
      <p className={title ? "mt-2 text-slate-600" : "text-slate-500"}>{message}</p>
    </div>
  );
}
