import { ArrowUpRightIcon, GithubLogoIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { AuthsLogo } from "./AuthsLogo";
import { SearchDialog } from "./SearchDialog";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={`site-header${compact ? " site-header-compact" : ""}`}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Auths documentation home">
          <AuthsLogo />
          <span>auths</span>
          <small>docs</small>
        </Link>
        <nav className="header-nav" aria-label="Primary navigation">
          <Link href="/guides/protect-rest-effect">Start</Link>
          <Link href="/reference/sdk">SDKs</Link>
          <Link href="/reference/runtime-api">Runtime API</Link>
          <Link href="/concepts">Concepts</Link>
          <Link href="/architecture">Architecture</Link>
          <Link href="/operations">Operations</Link>
          <details className="header-more">
            <summary>More</summary>
            <div><Link href="/integrations">Integrations</Link><Link href="/assurance">Assurance</Link></div>
          </details>
        </nav>
        <div className="header-search">
          <SearchDialog />
        </div>
        <a
          className="github-link"
          href="https://github.com/auths-dev/auths-proof"
          rel="noreferrer"
          target="_blank"
        >
          <GithubLogoIcon aria-hidden="true" size={19} weight="regular" />
          <span>GitHub</span>
          <ArrowUpRightIcon aria-hidden="true" size={14} weight="bold" />
        </a>
      </div>
    </header>
  );
}
