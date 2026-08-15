import type { ComponentPropsWithoutRef, TableHTMLAttributes } from "react";

type DocsTableProps = TableHTMLAttributes<HTMLTableElement> & {
  "aria-label"?: string;
};

export function DocsTable({
  "aria-label": ariaLabel = "Documentation table",
  children,
  className,
  ...props
}: DocsTableProps) {
  return (
    <div
      aria-label={`${ariaLabel}; scroll horizontally to see every column`}
      className="docs-table-region"
      role="region"
    >
      <table
        {...props}
        aria-label={ariaLabel}
        className={["docs-table", className].filter(Boolean).join(" ")}
        data-docs-table="true"
      >
        {children}
      </table>
    </div>
  );
}

export function DocsTableHeaderCell({ scope = "col", ...props }: ComponentPropsWithoutRef<"th">) {
  return <th {...props} scope={scope} />;
}
