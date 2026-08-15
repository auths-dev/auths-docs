import type { MDXComponents } from "mdx/types";
import { GuideCallout } from "./app/components/GuideBlocks";
import { DocsTable, DocsTableHeaderCell } from "./app/components/docs/DocsTable";
import {
  AssuranceClaims,
  DemoGallery,
  GeneratedReference,
  NextSteps,
  OutcomeBoundary,
  ProductStatus,
  Recipe,
  RepositoryExample,
  RuntimeEndpoints,
  SourceLink,
  StableCodeTable,
} from "./app/components/docs/ProductBlocks";

export const mdxComponents: MDXComponents = {
  h1: () => null,
  table: DocsTable,
  th: DocsTableHeaderCell,
  AssuranceClaims,
  DemoGallery,
  GeneratedReference,
  GuideCallout,
  NextSteps,
  OutcomeBoundary,
  ProductStatus,
  Recipe,
  RepositoryExample,
  RuntimeEndpoints,
  SourceLink,
  StableCodeTable,
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxComponents, ...components };
}
