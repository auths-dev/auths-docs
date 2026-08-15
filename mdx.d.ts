declare module "*.mdx" {
  import type { ComponentType } from "react";
  import type { MDXProps } from "mdx/types";

  export const frontmatter: Readonly<{
    title: string;
    description: string;
    order?: number;
    status?: "prelaunch" | "pre-audit" | "repository-preview" | "public-sdk-surface";
  }>;
  export const heading: string;
  const MDXContent: ComponentType<MDXProps>;
  export default MDXContent;
}
