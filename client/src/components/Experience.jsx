import Section from "./Section.jsx";

export default function Experience({ experience }) {
  return (
    <Section id="experience" index={2} title="Experience">
      <div className="space-y-6">
        {experience.map((job) => (
          <div key={job.id} className="rounded-lg border border-border bg-surface p-6">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="font-display text-lg font-medium text-ink">
                {job.title} <span className="text-muted">· {job.company}</span>
              </h3>
              <p className="font-mono text-sm text-muted">
                {job.start_date} – {job.end_date}
              </p>
            </div>
            <p className="mt-1 font-mono text-xs text-muted">{job.location}</p>
            <ul className="mt-4 space-y-2">
              {job.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/90">
                  <span className="mt-1 text-amber">▸</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}