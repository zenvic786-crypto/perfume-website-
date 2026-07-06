export default function BottleGlyph({ tint = "#B8843C" }: { tint?: string }) {
  return (
    <svg
      viewBox="0 0 160 220"
      className="h-44 w-auto"
      fill="none"
      aria-hidden="true"
    >
      <rect x="62" y="18" width="36" height="16" rx="3" stroke={tint} strokeWidth="1.4" />
      <path
        d="M62 34h36l8 16v144a10 10 0 0 1-10 10H64a10 10 0 0 1-10-10V50z"
        stroke={tint}
        strokeWidth="1.6"
      />
      <path d="M54 96h52" stroke={tint} strokeWidth="0.7" opacity="0.5" />
      <rect
        x="56"
        y="120"
        width="48"
        height="60"
        rx="2"
        fill={tint}
        opacity="0.12"
      />
      <path d="M56 140h48" stroke={tint} strokeWidth="0.6" opacity="0.4" />
      <path d="M56 160h48" stroke={tint} strokeWidth="0.6" opacity="0.4" />
    </svg>
  );
}
