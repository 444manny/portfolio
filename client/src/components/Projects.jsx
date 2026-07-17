import { ExternalLink, Github } from "lucide-react";
import Section from "./Section.jsx";

const STATUS_STYLES = {
  active: "text-mint border-mint/30 bg-mint/10",
  in_progress: "text-amber border-amber/30 bg-amber/10",
};

export default function Projects({ projects }) {
  return (
    <Section id="projects" index={3} title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="card-grid-bg flex flex-col rounded-lg border border-border bg-surface p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-muted">id: {project.slug}</p>
                <h3 className="mt-1 font-display text-lg font-medium text-ink">
                  {project.name}
                </h3>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                  STATUS_STYLES[project.status] || "text-muted border-border"
                }`}
              >
                {project.status.replace("_", " ")}
              </span>
            </div>

            <p className="mt-2 text-sm text-muted">{project.tagline}</p>

            <ul className="mt-4 space-y-2">
              {project.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/90">
                  <span className="mt-1 text-amber">▸</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex gap-4 border-t border-border pt-4">
              {project.repo_url && (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring flex items-center gap-1.5 rounded font-mono text-xs text-muted hover:text-amber"
                >
                  <Github size={14} /> source
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring flex items-center gap-1.5 rounded font-mono text-xs text-muted hover:text-amber"
                >
                  <ExternalLink size={14} /> live
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}