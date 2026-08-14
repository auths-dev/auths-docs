import type { Metadata } from "next";
import { RuntimeReference } from "../../components/RuntimeReference";
import { SiteHeader } from "../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Runtime API Reference",
  description: "The HTTPS contract for the Auths production runtime.",
};

export default function RuntimeApiReferencePage() {
  return <div className="site-frame sdk-site"><SiteHeader compact /><RuntimeReference /></div>;
}
