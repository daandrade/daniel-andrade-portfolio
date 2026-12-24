export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1.5" y="1.5" width="61" height="61" rx="16" fill="#0C1017" stroke="rgba(255,255,255,0.14)" />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fill="#F4F7FA"
        fontFamily="Space Grotesk, sans-serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="-1"
      >
        DA
      </text>
      <circle cx="48" cy="46" r="2.4" fill="#57E5FF" />
    </svg>
  );
}
