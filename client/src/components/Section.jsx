export default function Section({ id, index, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-14 scroll-mt-20">
      <div className="mb-8 flex items-baseline gap-3 border-b border-border pb-4">
        <span className="font-mono text-sm text-amber">// {String(index).padStart(2, "0")}</span>
        <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
      </div>
      {children}
    </section>
  );
}