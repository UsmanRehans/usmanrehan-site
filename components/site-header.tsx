import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-serif text-[15px] tracking-tight">
            Usman Rehan
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-[13px] text-muted">
          <a href="#work" className="hidden transition-colors hover:text-ink sm:inline">
            Work
          </a>
          <a
            href="#ventures"
            className="hidden transition-colors hover:text-ink sm:inline"
          >
            Ventures
          </a>
          <a
            href="#contact"
            className="hidden transition-colors hover:text-ink sm:inline"
          >
            Contact
          </a>
          <Link
            href="/resume"
            className="hidden transition-colors hover:text-ink sm:inline"
          >
            Résumé
          </Link>
          <Link
            href="/investors"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-ink/80 transition-colors hover:border-ink/30 hover:text-ink"
          >
            Investor login
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="transition-transform group-hover:translate-x-0.5"
            >
              <path
                d="M2.5 6h7M6.5 3l3 3-3 3"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </nav>
      </div>
    </header>
  );
}
