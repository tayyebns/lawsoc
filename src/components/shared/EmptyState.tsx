export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-cream-100 border border-ink-200 p-7 md:p-10">
      <div className="w-8 h-px bg-gold-500 mb-5" aria-hidden="true" />
      <h3 className="text-2xl text-navy-900 mb-3">{title}</h3>
      <p className="text-ink-500 max-w-2xl leading-relaxed">{description}</p>
    </div>
  );
}
