/**
 * Dekoratif çizimler. Hepsi elle çizilmiş inline SVG, ince çizgi, currentColor.
 * Tamamı `aria-hidden` — anlam taşımazlar, yalnızca sayfaya görsel ağırlık katarlar.
 */

/** Yukarıdan görünen saha çizgileri. Koyu yeşil bölümlerde zemin motifi olarak kullanılır. */
export function PitchMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 280"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="4" y="4" width="412" height="272" rx="6" />
      <path d="M210 4v272" />
      <circle cx="210" cy="140" r="46" />
      <circle cx="210" cy="140" r="2.6" />
      <rect x="4" y="72" width="68" height="136" />
      <rect x="4" y="106" width="26" height="68" />
      <rect x="348" y="72" width="68" height="136" />
      <rect x="390" y="106" width="26" height="68" />
      <path d="M72 118a26 26 0 0 0 0 44" />
      <path d="M348 118a26 26 0 0 1 0 44" />
      <path d="M4 22a18 18 0 0 0 18-18" />
      <path d="M4 258a18 18 0 0 1 18 18" />
      <path d="M416 22a18 18 0 0 1-18-18" />
      <path d="M416 258a18 18 0 0 0-18 18" />
    </svg>
  );
}

/* --------------------------------------------------------------------- */
/* Dijital büyüme kartlarındaki mini maketler                             */
/* --------------------------------------------------------------------- */

const sketchProps = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

/** Tarayıcı penceresi — "Web sitesi" kartı. */
export function WebsiteSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 104" className={className} {...sketchProps}>
      <rect x="1" y="1" width="198" height="102" rx="8" />
      <path d="M1 22h198" />
      <circle cx="14" cy="11.5" r="2.4" />
      <circle cx="24" cy="11.5" r="2.4" />
      <circle cx="34" cy="11.5" r="2.4" />
      <rect x="48" y="6.5" width="86" height="10" rx="5" />
      <rect x="14" y="34" width="60" height="42" rx="4" />
      <path d="M88 38h58" />
      <path d="M88 48h74" />
      <path d="M88 58h44" />
      <rect x="88" y="66" width="38" height="12" rx="6" />
      <path d="M14 86h44" />
    </svg>
  );
}

/** Arama sonuçları + yapay zeka yanıtı — "SEO ve GEO" kartı. */
export function SearchSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 104" className={className} {...sketchProps}>
      {/* arama kutusu */}
      <rect x="1" y="4" width="120" height="20" rx="10" />
      <circle cx="14" cy="14" r="4.4" />
      <path d="m17.6 17.6 3 3" />
      <path d="M30 14h44" />
      {/* sonuç satırları */}
      <path d="M4 38h52" />
      <path d="M4 47h84" />
      <path d="M4 62h44" />
      <path d="M4 71h72" />
      <path d="M4 86h56" />
      <path d="M4 95h66" />
      {/* yapay zeka yanıt balonu */}
      <path d="M130 34h62a6 6 0 0 1 6 6v40a6 6 0 0 1-6 6h-46l-10 10V40a6 6 0 0 1 6-6Z" />
      <path d="M140 50h42" />
      <path d="M140 60h34" />
      <path d="M140 70h24" />
    </svg>
  );
}

/** Film karesi — "Kreatif prodüksiyon" kartı. */
export function ProductionSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 104" className={className} {...sketchProps}>
      <rect x="1" y="12" width="198" height="80" rx="8" />
      <path d="M22 12v80" />
      <path d="M178 12v80" />
      {[24, 44, 64, 84].map((y) => (
        <rect key={`l${y}`} x="7" y={y - 6} width="8" height="10" rx="2" />
      ))}
      {[24, 44, 64, 84].map((y) => (
        <rect key={`r${y}`} x="185" y={y - 6} width="8" height="10" rx="2" />
      ))}
      <circle cx="100" cy="52" r="19" />
      <path d="m94 45 13 7-13 7z" />
    </svg>
  );
}

/** Reklam kartı — "Meta reklam yönetimi" kartı. */
export function AdSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 104" className={className} {...sketchProps}>
      <rect x="34" y="1" width="132" height="102" rx="8" />
      <circle cx="50" cy="16" r="6" />
      <path d="M62 13h40" />
      <path d="M62 21h24" />
      <rect x="42" y="30" width="116" height="40" rx="4" />
      <path d="m52 62 16-14 12 10 14-16 20 20" />
      <circle cx="128" cy="42" r="4.4" />
      <path d="M42 80h52" />
      <rect x="112" y="74" width="46" height="14" rx="7" />
      <path d="M42 94h34" />
    </svg>
  );
}

export const sketches = {
  website: WebsiteSketch,
  search: SearchSketch,
  production: ProductionSketch,
  ad: AdSketch,
} as const;

export type SketchName = keyof typeof sketches;
