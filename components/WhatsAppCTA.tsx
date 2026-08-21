import type { ReactNode } from "react";
import { contact } from "@/lib/content";
import { IconWhatsApp } from "./Icons";

export function whatsappHref(message: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

type Variant = "solid" | "outline" | "dark" | "ghost";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  /* nane yeşili dolu */
  solid:
    "bg-green-400 text-green-900 hover:bg-[#2fb994] shadow-soft",
  /* çerçeveli, koyu zemin üstünde */
  outline:
    "border border-white/30 text-white hover:border-white/60 hover:bg-white/5",
  /* koyu yeşil dolu, açık zemin üstünde */
  dark: "bg-green-800 text-white hover:bg-green-700 shadow-soft",
  ghost:
    "border border-line bg-paper text-text hover:border-green-600",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.875rem] gap-2",
  md: "h-12 px-5 text-[0.95rem] gap-2.5",
  lg: "h-[54px] px-7 text-[1rem] gap-2.5",
};

type Props = {
  /** WhatsApp'a önceden yazılmış olarak gidecek mesaj */
  message: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withIcon?: boolean;
  /** Ekran okuyucular için ek açıklama */
  ariaLabel?: string;
};

/** Sitedeki tüm WhatsApp butonları bu bileşeni kullanır. */
export default function WhatsAppCTA({
  message,
  children,
  variant = "solid",
  size = "md",
  className,
  withIcon = true,
  ariaLabel,
}: Props) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener"
      aria-label={ariaLabel}
      className={`inline-flex select-none items-center justify-center rounded-full font-semibold transition-colors duration-200 ${
        variants[variant]
      } ${sizes[size]} ${className ?? ""}`}
    >
      {withIcon ? <IconWhatsApp size={size === "sm" ? 17 : 19} /> : null}
      <span>{children}</span>
    </a>
  );
}
