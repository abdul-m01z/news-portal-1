interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading({ eyebrow, title, description, as = "h2" }: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className="mb-7">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">{eyebrow}</p>}
      <Heading className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{title}</Heading>
      {description && <p className="mt-2 max-w-2xl text-slate-600">{description}</p>}
    </div>
  );
}