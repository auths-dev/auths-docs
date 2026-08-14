import type { Metadata } from "next";
import { ApiReference } from "../components/ApiReference";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "API Reference",
  description: "Reference the Auths create, delegate, execute, and verify operations across Rust, TypeScript, and Python.",
};

export default function ApiReferencePage() {
  return (
    <div className="site-frame api-site">
      <SiteHeader compact />
      <ApiReference />
    </div>
  );
}
