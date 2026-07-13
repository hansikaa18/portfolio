export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-t border-line pt-6">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
        {eyebrow}
      </span>
      <h2 className="font-display text-2xl font-medium text-ink sm:text-[1.75rem]">
        {title}
      </h2>
    </div>
  );
}
