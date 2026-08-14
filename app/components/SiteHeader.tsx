import Link from "next/link";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={`site-header${compact ? " site-header-compact" : ""}`}>
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Auths documentation home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>auths</span>
          <small>docs</small>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/guides/protect-rest-effect">Start</Link>
          <Link href="/#model">Concepts</Link>
          <Link href="/#receipts">Architecture</Link>
          <span className="nav-muted" aria-disabled="true">Reference</span>
        </nav>
        <div className="header-actions">
          <button className="search-button" type="button" aria-label="Search documentation">
            <span aria-hidden="true">⌕</span>
            <span>Search</span>
            <kbd>⌘ K</kbd>
          </button>
          <a className="github-link" href="https://github.com/auths-dev/auths-proof">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
