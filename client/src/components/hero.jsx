import { useEffect, useRef, useState } from "react";

export default function Hero({ profile }) {
  const [visibleChars, setVisibleChars] = useState(0);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  const json = profile
    ? JSON.stringify(
        {
          role: profile.role,
          status: profile.status,
          stack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "Docker", "AWS"],
        },
        null,
        2
      )
    : "";

  useEffect(() => {
    if (!json) return;
    setVisibleChars(0);
    const id = setInterval(() => {
      setVisibleChars((v) => {
        if (v >= json.length) {
          clearInterval(id);
          return v;
        }
        return v + 2;
      });
    }, 12);
    return () => clearInterval(id);
  }, [json]);

  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleMouseMove(e) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -12, y: x * 12 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-16 md:pt-24">
      <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="mb-3 font-mono text-sm text-amber">
            GET /emmanuel <span className="text-muted">→ 200 OK</span>
          </p>
          <h1 className="font-display text-5xl font-bold leading-none text-ink sm:text-6xl md:text-7xl">
            Emmanuel
            <br />
            Adeogun
          </h1>
          <p className="mt-4 font-mono text-base text-amber sm:text-lg">
            {profile?.role || "Final-Year Computer Science Student"}
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            {profile?.summary ||
              "Final-year Computer Science student focused on APIs, databases, and deployment."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="focus-ring rounded-md bg-amber px-5 py-2.5 font-mono text-sm font-medium text-base transition-transform hover:-translate-y-0.5">
              view_projects()
            </a>
            <a href="#contact" className="focus-ring rounded-md border border-border px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-amber hover:text-amber">
              get_in_touch()
            </a>
          </div>
        </div>

        <div
          className="flex flex-col items-center gap-6"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative aspect-[4/5] w-full max-w-xs cursor-pointer overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/40 transition-transform duration-150 ease-out"
            style={{
              transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <img
              src="/profile.jpg"
              alt="Emmanuel Adeogun"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />
            <div className="hidden h-full w-full items-center justify-center bg-surface2 font-mono text-xs text-muted">
              add client/public/profile.jpg
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent" />
          </div>

          <div className="w-full max-w-xs rounded-lg border border-border bg-surface shadow-xl shadow-black/30">
            <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              <span className="ml-2 font-mono text-xs text-muted">response.json</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-mint">
              {json.slice(0, visibleChars)}
              <span className="animate-blink text-ink">▍</span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}