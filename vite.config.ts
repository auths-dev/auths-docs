import vinext from "vinext";
import { defineConfig } from "vite";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import hostingConfig from "./.openai/hosting.json";
import { sites } from "./build/sites-vite-plugin";

function mdxFrontmatter() {
  return {
    name: "auths-docs-mdx-frontmatter",
    enforce: "pre" as const,
    transform(source: string, id: string) {
      if (!id.includes("/content-v2/") || !id.endsWith(".mdx") || !source.startsWith("---\n")) return null;
      const end = source.indexOf("\n---\n", 4);
      if (end < 0) throw new TypeError(`${id} has unterminated frontmatter`);
      const metadata = Object.fromEntries(source.slice(4, end).split("\n").filter(Boolean).map((line) => {
        const separator = line.indexOf(":");
        if (separator < 1) throw new TypeError(`${id} has invalid frontmatter: ${line}`);
        const key = line.slice(0, separator).trim();
        const raw = line.slice(separator + 1).trim();
        const value = /^(['"]).*\1$/.test(raw) ? raw.slice(1, -1) : /^\d+$/.test(raw) ? Number(raw) : raw;
        return [key, value];
      }));
      let body = source.slice(end + 5);
      const heading = body.match(/^#\s+(.+)\n/)?.[1] ?? String(metadata.title);
      body = body.replace(/^#\s+.+\n+/, "");
      return `export const frontmatter = ${JSON.stringify(metadata)};\nexport const heading = ${JSON.stringify(heading)};\n${body}`;
    },
  };
}

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  "00000000-0000-4000-8000-000000000000";

const { d1, r2 } = hostingConfig;

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";

const localBindingConfig = {
  main: "./worker/index.ts",
  compatibility_flags: ["nodejs_compat"],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: "site-creator-d1",
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: "site-creator-r2",
        },
      ]
    : [],
};

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      mdxFrontmatter(),
      { ...mdx({ include: /\.mdx$/, remarkPlugins: [remarkGfm] }), enforce: "pre" },
      vinext(),
      sites(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        config: localBindingConfig,
      }),
    ],
  };
});
