import Section from "./Section.jsx";

export default function Education({ education }) {
  return (
    <Section id="education" index={1} title="Education">
      {education.map((ed) => (
        <div
          key={ed.id}
          className="flex flex-col justify-between gap-1 rounded-lg border border-border bg-surface p-5 sm:flex-row sm:items-center"
        >
          <div>
            <h3 className="font-display text-lg font-medium text-ink">{ed.institution}</h3>
            <p className="mt-1 font-mono text-sm text-muted">{ed.qualification}</p>
          </div>
          <div className="text-left font-mono text-sm text-muted sm:text-right">
            <p>{ed.location}</p>
            <p>
              {ed.start_date} – {ed.end_date}
            </p>
          </div>
        </div>
      ))}
    </Section>
  );
}