// Logo "K" da Klyon Digital em SVG (mesmo desenho da logo do Instagram).
export default function KlyonLogo({size = 40, className = ""}: {size?: number; className?: string}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="klyon-k" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1e5bff" />
          <stop offset="1" stopColor="#19d6ff" />
        </linearGradient>
      </defs>
      <path d="M22 20h14v42L22 80z" fill="currentColor" />
      <path d="M36 52L62 20h18L36 62z" fill="url(#klyon-k)" />
      <path d="M45 57l8-8 27 31H66z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}
