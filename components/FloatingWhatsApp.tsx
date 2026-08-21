"use client";

import { useEffect, useState } from "react";
import { waMessages } from "@/lib/content";
import { IconWhatsApp } from "./Icons";
import { whatsappHref } from "./WhatsAppCTA";

/** Mobilde sağ altta sabit duran, yukarı kaydırınca beliren WhatsApp butonu. */
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const scrollingUp = y < lastY;
      // En üstteyken gizle; yukarı kaydırıldığında göster.
      setVisible(y > 420 && scrollingUp);
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappHref(waMessages.float)}
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp'tan yazın"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-700 text-white shadow-lift transition-[opacity,transform] duration-300 md:hidden ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <IconWhatsApp size={27} />
    </a>
  );
}
