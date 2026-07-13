const links = [
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="focus-ring font-display text-sm font-medium tracking-tight text-ink"
        >
          Hansikaa Aggarwal
        </a>
        <ul className="hidden gap-6 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="focus-ring font-mono text-xs uppercase tracking-wide text-muted transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:hansikaaaggarwal@gmail.com"
          className="focus-ring rounded-full border border-line px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Say hi
        </a>
      </nav>
    </header>
  );
}
