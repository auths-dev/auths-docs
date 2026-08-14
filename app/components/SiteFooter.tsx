import Link from "next/link";
import { AuthsLogo } from "./AuthsLogo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Link className="brand brand-footer" href="/">
            <AuthsLogo />
            <span>auths</span>
          </Link>
          <p>Precise authority for an internet of people and agents.</p>
        </div>
        <div className="footer-links">
          <Link href="/get-started/quickstarts/local-rest-effect">Quickstart</Link>
          <Link href="/developers/integrations">Integrations</Link>
          <Link href="/operations">Operations</Link>
          <Link href="/assurance">Assurance</Link>
          <a href="https://github.com/auths-dev/auths-proof">GitHub</a>
          <span>Apache-2.0 / MIT</span>
        </div>
      </div>
    </footer>
  );
}
