export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-30 bg-bg/80 backdrop-blur border-b border-fg/10">
      <div className="flex items-center justify-between gap-4 px-[var(--pad)] h-20">
        <a href="#top" className="logo shrink-0 text-2xl md:text-3xl text-fg tracking-tight">
          asteria
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-fg/70 hover:text-accent transition-colors">
            What we do
          </a>
          <a href="#process" className="text-sm font-medium text-fg/70 hover:text-accent transition-colors">
            How it works
          </a>
          <a href="#work" className="text-sm font-medium text-fg/70 hover:text-accent transition-colors">
            Who we help
          </a>
        </nav>
        <a href="#contact" className="btn btn-primary shrink-0">
          Get a free quote
        </a>
      </div>
    </header>
  );
}
