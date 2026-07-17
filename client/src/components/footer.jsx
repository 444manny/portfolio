export default function Footer({ profile }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 font-mono text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile?.name || "Emmanuel Adeogun"}</p>
        <p>built with React · Express · PostgreSQL · Docker</p>
      </div>
    </footer>
  );
}