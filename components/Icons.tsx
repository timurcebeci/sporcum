import type { SVGProps } from "react";

export type IconName =
  | "wallet"
  | "chat"
  | "clipboard"
  | "box"
  | "user"
  | "users"
  | "check"
  | "calendar"
  | "cash"
  | "chart"
  | "phone"
  | "whatsapp"
  | "instagram"
  | "globe"
  | "search"
  | "camera"
  | "target"
  | "compass"
  | "import"
  | "plug"
  | "live"
  | "question"
  | "tag"
  | "window"
  | "layers"
  | "spark";

type BaseProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 24, children, ...rest }: BaseProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

const paths: Record<IconName, React.ReactNode> = {
  wallet: (
    <>
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" />
      <path d="M3 8.5V7a2 2 0 0 1 2-2h10" />
      <path d="M21 11.5h-3.5a2 2 0 0 0 0 4H21" />
    </>
  ),
  chat: (
    <>
      <path d="M20 12.5c0 3.9-3.6 7-8 7a9.3 9.3 0 0 1-2.6-.37L4 21l1.3-3.6A6.6 6.6 0 0 1 4 12.5c0-3.9 3.6-7 8-7s8 3.1 8 7Z" />
      <path d="M9 11.5h6" />
      <path d="M9 14.5h3.5" />
    </>
  ),
  clipboard: (
    <>
      <path d="M9 4.5H7.5A1.5 1.5 0 0 0 6 6v13a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V6a1.5 1.5 0 0 0-1.5-1.5H15" />
      <rect x="9" y="2.8" width="6" height="3.4" rx="1.2" />
      <path d="M9.2 12.2l1.9 1.9 3.7-3.9" />
      <path d="M9.5 17.2h5" />
    </>
  ),
  box: (
    <>
      <path d="M20.5 8.4v7.2a1.6 1.6 0 0 1-.85 1.41l-6.9 3.6a1.6 1.6 0 0 1-1.5 0l-6.9-3.6a1.6 1.6 0 0 1-.85-1.41V8.4" />
      <path d="M3.9 7.06l7.35-3.53a1.6 1.6 0 0 1 1.5 0l7.35 3.53a.6.6 0 0 1 0 1.08l-7.35 3.63a1.6 1.6 0 0 1-1.5 0L3.9 8.14a.6.6 0 0 1 0-1.08Z" />
      <path d="M12 11.9V20" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.4" r="3.6" />
      <path d="M4.8 20.2a7.2 7.2 0 0 1 14.4 0" />
    </>
  ),
  users: (
    <>
      <circle cx="9.5" cy="8.6" r="3.3" />
      <path d="M3.4 19.8a6.1 6.1 0 0 1 12.2 0" />
      <path d="M16.4 5.7a3.3 3.3 0 0 1 0 6.4" />
      <path d="M17.6 14.3a6.1 6.1 0 0 1 3 5.5" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.3 12.3l2.6 2.6 4.8-5.2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.4" y="5.2" width="17.2" height="15.4" rx="2.4" />
      <path d="M3.4 10h17.2" />
      <path d="M8.2 3.4v3.4" />
      <path d="M15.8 3.4v3.4" />
      <path d="M8 13.9h.01" />
      <path d="M12 13.9h.01" />
      <path d="M16 13.9h.01" />
      <path d="M8 17.2h.01" />
      <path d="M12 17.2h.01" />
    </>
  ),
  cash: (
    <>
      <rect x="2.6" y="6" width="18.8" height="12" rx="2.2" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M6.3 9.6v4.8" />
      <path d="M17.7 9.6v4.8" />
    </>
  ),
  chart: (
    <>
      <path d="M3.6 3.8v14.4a2 2 0 0 0 2 2h14.8" />
      <path d="M7.6 16.4V11" />
      <path d="M12 16.4V6.8" />
      <path d="M16.4 16.4v-3.6" />
    </>
  ),
  phone: (
    <>
      <path d="M8.1 4.2 5.5 4A2 2 0 0 0 3.4 6.3c.35 3.5 1.98 6.8 4.6 9.4 2.6 2.62 5.9 4.25 9.4 4.6a2 2 0 0 0 2.2-2.1l-.2-2.6a1.6 1.6 0 0 0-1.2-1.42l-2.5-.6a1.6 1.6 0 0 0-1.6.55l-.95 1.14a12.4 12.4 0 0 1-4.9-4.9l1.14-.95a1.6 1.6 0 0 0 .55-1.6l-.6-2.5a1.6 1.6 0 0 0-1.24-1.2Z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.4 11.7a8.4 8.4 0 0 1-12.4 7.38L3.6 20.4l1.35-4.32A8.4 8.4 0 1 1 20.4 11.7Z" />
      <path d="M9.1 8.6c.28-.05.6.02.76.36l.63 1.36a.8.8 0 0 1-.13.86l-.42.48c.6 1.2 1.4 2 2.6 2.6l.48-.42a.8.8 0 0 1 .86-.13l1.36.63c.34.16.41.48.36.76-.14.78-.86 1.4-1.72 1.4-2.9 0-6.34-3.44-6.34-6.34 0-.86.62-1.58 1.4-1.72Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <path d="M16.9 7.1h.01" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M3.6 12h16.8" />
      <path d="M12 3.4c2.1 2.3 3.3 5.4 3.3 8.6s-1.2 6.3-3.3 8.6c-2.1-2.3-3.3-5.4-3.3-8.6S9.9 5.7 12 3.4Z" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.6" />
      <path d="M15.6 15.6 20.4 20.4" />
    </>
  ),
  camera: (
    <>
      <path d="M3.4 8.6a2 2 0 0 1 2-2h1.9l1.1-2h7.2l1.1 2h1.9a2 2 0 0 1 2 2v8.8a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2z" />
      <circle cx="12" cy="12.8" r="3.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1.1" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m14.9 9.1-1.4 4.4-4.4 1.4 1.4-4.4z" />
    </>
  ),
  import: (
    <>
      <path d="M12 3.6v9.6" />
      <path d="m8.2 9.6 3.8 3.8 3.8-3.8" />
      <path d="M4 15.2v2.6a2.6 2.6 0 0 0 2.6 2.6h10.8a2.6 2.6 0 0 0 2.6-2.6v-2.6" />
    </>
  ),
  plug: (
    <>
      <path d="M9.4 14.6 6.7 17.3a3.8 3.8 0 0 0 5.4 5.4l.6-.6" transform="translate(0 -3.6)" />
      <path d="m14.6 9.4 2.7-2.7a3.8 3.8 0 0 0-5.4-5.4l-.6.6" transform="translate(0 3.6)" />
      <path d="m9.8 14.2 4.4-4.4" />
    </>
  ),
  live: (
    <>
      <circle cx="12" cy="12" r="2.4" />
      <path d="M7.8 7.8a5.9 5.9 0 0 0 0 8.4" />
      <path d="M16.2 16.2a5.9 5.9 0 0 0 0-8.4" />
      <path d="M4.9 4.9a10 10 0 0 0 0 14.2" />
      <path d="M19.1 19.1a10 10 0 0 0 0-14.2" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M9.7 9.5a2.4 2.4 0 0 1 4.6.8c0 1.6-2.3 2-2.3 3.4" />
      <path d="M12 16.9h.01" />
    </>
  ),
  tag: (
    <>
      <path d="M11.1 3.6H19a1.4 1.4 0 0 1 1.4 1.4v7.9a1.4 1.4 0 0 1-.41.99l-7.1 7.1a1.4 1.4 0 0 1-1.98 0l-7.9-7.9a1.4 1.4 0 0 1 0-1.98l7.1-7.1a1.4 1.4 0 0 1 .99-.41Z" />
      <path d="M16.2 7.8h.01" />
    </>
  ),
  window: (
    <>
      <rect x="2.8" y="4.4" width="18.4" height="15.2" rx="2.4" />
      <path d="M2.8 8.8h18.4" />
      <path d="M6 6.6h.01" />
      <path d="M8.6 6.6h.01" />
      <path d="M6.4 12.4h6.4" />
      <path d="M6.4 15.8h9.6" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.4 8.2 4.2L12 11.8 3.8 7.6z" />
      <path d="m3.8 12 8.2 4.2 8.2-4.2" />
      <path d="m3.8 16.4 8.2 4.2 8.2-4.2" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.4 13.9 9 19.4 11l-5.5 2-1.9 5.6-1.9-5.6L4.6 11 10.1 9z" />
      <path d="M18.4 16.6 19 18.4l1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" />
    </>
  ),
};

export function Icon({ name, ...rest }: BaseProps & { name: IconName }) {
  return <Base {...rest}>{paths[name]}</Base>;
}

/* --- Arayüz ikonları --- */

export function IconWhatsApp({ size = 20, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.7} {...rest}>
      {paths.whatsapp}
    </Base>
  );
}

export function IconPlay({ size = 20, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.7} {...rest}>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M10.3 9.2 15 12l-4.7 2.8z" />
    </Base>
  );
}

export function IconClose({ size = 20, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.75} {...rest}>
      <path d="M5.6 5.6 18.4 18.4" />
      <path d="M18.4 5.6 5.6 18.4" />
    </Base>
  );
}

export function IconMenu({ size = 22, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.75} {...rest}>
      <path d="M3.8 7.2h16.4" />
      <path d="M3.8 12h16.4" />
      <path d="M3.8 16.8h16.4" />
    </Base>
  );
}

export function IconChevron({ size = 20, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.75} {...rest}>
      <path d="M6.5 9.5 12 15l5.5-5.5" />
    </Base>
  );
}

export function IconMail({ size = 20, ...rest }: BaseProps) {
  return (
    <Base size={size} {...rest}>
      <rect x="3" y="5.4" width="18" height="13.2" rx="2.4" />
      <path d="m3.8 7.2 7.2 5.1a1.7 1.7 0 0 0 2 0l7.2-5.1" />
    </Base>
  );
}

export function IconTick({ size = 18, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.75} {...rest}>
      <path d="M4.6 12.4 9.4 17 19.4 6.6" />
    </Base>
  );
}

export function IconArrow({ size = 18, ...rest }: BaseProps) {
  return (
    <Base size={size} strokeWidth={1.7} {...rest}>
      <path d="M4.6 12h14.2" />
      <path d="M13.4 6.6 18.8 12l-5.4 5.4" />
    </Base>
  );
}
