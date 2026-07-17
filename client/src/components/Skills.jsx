import Section from "./Section.jsx";

export default function Skills({ skills }) {
  return (
    <Section id="skills" index={4} title="Skills">
      <div className="overflow-hidden rounded-lg border border-border">
        {skills.map((group, i) => (
          <div
            key={group.id}
            className={`flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:gap-6 ${
              i % 2 === 0 ? "bg-surface" : "bg-surface2"
            }`}
          >
            <span className="w-full shrink-0 font-mono text-sm text-amber sm:w-48">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-base px-2.5 py-1 font-mono text-xs text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}