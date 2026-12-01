// card with a title bar, used by answers and followups; white unless bg says otherwise
export default function SectionView({
  id,
  title,
  subtitle,
  bg = "bg-white",
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`rounded-2xl border border-neutral-300 shadow-sm ${bg}`}
    >
      <div className="border-b border-neutral-200 px-4 py-3">
        <h2 className="m-0 text-sm font-semibold text-neutral-700">{title}</h2>
        {subtitle && <p className="m-0 text-xs text-neutral-500">{subtitle}</p>}
      </div>
      <div className="px-4 py-1">{children}</div>
    </section>
  );
}
