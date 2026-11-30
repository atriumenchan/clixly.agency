export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="6" width="28" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 12h28M10 12v14" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
