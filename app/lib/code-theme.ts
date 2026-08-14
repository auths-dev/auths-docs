import type { PrismTheme } from "prism-react-renderer";

export const authsCodeTheme: PrismTheme = {
  plain: {
    backgroundColor: "transparent",
    color: "#dce8e3",
  },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#74877f", fontStyle: "italic" } },
    { types: ["punctuation"], style: { color: "#9eb0a9" } },
    { types: ["property", "tag", "constant", "symbol", "deleted"], style: { color: "#df9d7d" } },
    { types: ["boolean", "number"], style: { color: "#e8bd79" } },
    { types: ["selector", "attr-name", "string", "char", "builtin", "inserted"], style: { color: "#9bd5bd" } },
    { types: ["operator", "entity", "url", "variable"], style: { color: "#9ec7d8" } },
    { types: ["atrule", "attr-value", "function", "class-name"], style: { color: "#83b8e5" } },
    { types: ["keyword"], style: { color: "#c6a6e8" } },
    { types: ["regex", "important"], style: { color: "#e6a96d" } },
  ],
};
