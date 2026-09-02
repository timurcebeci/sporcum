type LogoMarkProps = {
  size?: number;
  className?: string;
  title?: string;
};

/** Krem/yeşil çizgilerle çizilmiş futbol topu. Renk currentColor üzerinden gelir. */
export function LogoMark({ size = 36, className, title }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={4.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <circle cx="100" cy="100" r="74" />
      <path d="M 100 71 L 72.42 91.04 L 82.95 123.46 L 117.05 123.46 L 127.58 91.04 Z" />
      <path d="M 100 71 L 100 45" />
      <path d="M 100 45 L 74.77 30.43" />
      <path d="M 100 45 L 125.23 30.43" />
      <path d="M 72.42 91.04 L 47.69 83" />
      <path d="M 47.69 83 L 26.04 102.5" />
      <path d="M 47.69 83 L 41.63 54.51" />
      <path d="M 82.95 123.46 L 67.67 144.5" />
      <path d="M 67.67 144.5 L 79.52 171.11" />
      <path d="M 67.67 144.5 L 38.7 141.45" />
      <path d="M 117.05 123.46 L 132.33 144.5" />
      <path d="M 132.33 144.5 L 161.3 141.45" />
      <path d="M 132.33 144.5 L 120.48 171.11" />
      <path d="M 127.58 91.04 L 152.31 83" />
      <path d="M 152.31 83 L 158.37 54.51" />
      <path d="M 152.31 83 L 173.96 102.5" />
    </svg>
  );
}

type LogoProps = {
  size?: number;
  className?: string;
  wordmarkClassName?: string;
};

/** Topu + "Spor 7/24" wordmark. */
export default function Logo({ size = 34, className, wordmarkClassName }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark size={size} />
      <span
        className={`font-display text-[1.28rem] font-extrabold tracking-[-0.03em] ${
          wordmarkClassName ?? ""
        }`}
      >
        Spor 7/24
      </span>
    </span>
  );
}
