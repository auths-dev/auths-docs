import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://auths-docs-prototype.brian-s-deely.chatgpt.site"),
  title: {
    default: "Auths Documentation",
    template: "%s · Auths Documentation",
  },
  description:
    "Learn how to give people and agents precise, portable authority—and prove what happened.",
  openGraph: {
    title: "Authority for the exact thing. Nothing more.",
    description:
      "Learn how to give people and agents precise, portable authority—and prove what happened.",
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
