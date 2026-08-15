import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.auths.dev"),
  title: {
    default: "Auths Docs",
    template: "%s · Auths Docs",
  },
  description:
    "Give software narrow authority for one exact action, execute through a closed boundary, and prove what happened.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Auths Docs — authority for one exact action",
    description:
      "Give software narrow authority for one exact action, execute through a closed boundary, and prove what happened.",
    images: [
      {
        url: "/auths-docs-social.png",
        width: 1536,
        height: 864,
        alt: "Auths — Authority for the exact thing. Nothing more.",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
