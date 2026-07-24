const links = [
  { href: "#services", label: "What we do" },
  { href: "#process", label: "How it works" },
  { href: "#work", label: "Who we help" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="px-[var(--pad)] py-16 border-t border-fg/10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <span className="logo text-2xl text-fg">asteria</span>
          <p className="text-fg/60 text-sm mt-2 max-w-xs">
            Good-looking, functional websites for tradespeople and local businesses.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-fg/70 hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:hello@asteria.studio"
          className="text-sm text-accent font-medium hover:underline"
        >
          hello@asteria.studio
        </a>
      </div>
      <div className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4 mt-12 pt-8 border-t border-fg/10 text-xs uppercase tracking-[0.2em] text-fg/40">
        <span>&copy; {new Date().getFullYear()} Asteria</span>
        <span>A Nebula studio</span>
      </div>
    </footer>
  );
}
