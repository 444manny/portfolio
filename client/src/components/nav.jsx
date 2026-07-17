import { useEffect, useState } from "react";
import { Github, Linkedin } from "lucide-react";

const LINKS = [
  { label: "education", href: "#education" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "contact", href: "#contact" },
];

export default function Nav({ profile, apiOnline }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-base/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm text-ink">
          <span className="text-amber">~/</span>emmanuel
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="focus-ring rounded font-mono text-sm text-muted transition-colors hover:text-amber"
            >
              /{link.label}
            </a>
          ))}
          <span className="flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
            <span
              className={`h-2 w-2 rounded-full ${apiOnline ? "bg-mint" : "bg-muted"}`}
              aria-hidden="true"
            />
            {apiOnline ? "200 online" : "offline"}
          </span>
          {profile?.github_url && (
            <a href={profile.github_url} target="_blank" rel="noreferrer" aria-label="GitHub" className="focus-ring rounded text-muted transition-colors hover:text-ink">
              <Github size={18} />
            </a>
          )}
          {profile?.linkedin_url && (
            <a href={profile.linkedin_url} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="focus-ring rounded text-muted transition-colors hover:text-ink">
              <Linkedin size={18} />
            </a>
          )}
        </nav>

        <button
          className="focus-ring rounded font-mono text-sm text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? "close()" : "menu()"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 md:hidden">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="focus-ring rounded py-2 font-mono text-sm text-muted hover:text-amber">
              /{link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}