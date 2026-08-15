import { ArrowUpRightIcon, GithubLogoIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { AuthsLogo } from "./AuthsLogo";
import { SearchDialog } from "./SearchDialog";
import { primaryNavigation, utilityNavigation } from "../lib/navigation";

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
          {primaryNavigation.map((page) => <Link href={page.path} key={page.id}>{page.title}</Link>)}
          {utilityNavigation.map((page) => <Link className="header-utility-link" href={page.path} key={page.id}>{page.title}</Link>)}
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
