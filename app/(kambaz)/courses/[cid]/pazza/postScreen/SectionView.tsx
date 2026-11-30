// white card with a title bar, used by answers and followups
export default function SectionView({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-neutral-300 bg-white shadow-sm"
    >
      <h2 className="m-0 border-b border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700">
        {title}
      </h2>
      <div className="px-4 py-3">{children}</div>
    </section>
  );
}
