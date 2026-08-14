export function MdiIcon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d={path} fill="currentColor" />
    </svg>
  );
}
