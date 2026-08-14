import type { Metadata } from "next";
import { SdkReference } from "../components/SdkReference";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "SDK Reference",
  description: "Reference the Auths create, delegate, execute, and verify operations across Rust, TypeScript, and Python.",
};

export default function SdkReferencePage() {
  return (
    <div className="site-frame sdk-site">
      <SiteHeader compact />
      <SdkReference />
    </div>
  );
}
