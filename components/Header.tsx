"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import WhatsAppCTA from "./WhatsAppCTA";
import { IconClose, IconMenu } from "./Icons";
import { nav, site, waMessages } from "@/lib/content";

/** forceSolid: alt sayfalarda (koyu hero olmadığında) header her zaman zeminli görünür. */
export default function Header({ forceSolid = false }: { forceSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Sayfa başındayken header koyu yeşil hero'nun üstünde durur: açık renk metin.
  // Hero'suz sayfalarda forceSolid ile her zaman zeminli kalır.
  const solid = forceSolid || scrolled || menuOpen;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        solid
          ? "border-b border-line bg-[rgba(247,243,232,0.92)] shadow-[0_1px_0_rgba(19,34,30,0.03)] backdrop-blur-md"
          : "on-dark border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <a
          href="#top"
          className={`transition-[color,opacity] duration-300 hover:opacity-80 ${
            solid ? "text-green-800" : "text-cream"
          }`}
          aria-label={`${site.name} — sayfa başı`}
        >
          <Logo size={32} />
        </a>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`link-underline text-[0.925rem] font-medium transition-colors duration-300 ${
                    solid
                      ? "text-text/85 hover:text-green-800"
                      : "text-cream/80 hover:text-green-400"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppCTA
            message={waMessages.header}
            variant={solid ? "dark" : "solid"}
            size="sm"
            className="hidden sm:inline-flex"
          >
            WhatsApp
          </WhatsAppCTA>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobil-menu"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
              solid
                ? "border-line bg-paper text-green-900 hover:border-green-600"
                : "border-white/25 bg-transparent text-cream hover:border-white/60"
            }`}
          >
            {menuOpen ? <IconClose size={19} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobil-menu"
        hidden={!menuOpen}
        className="border-t border-line bg-cream lg:hidden"
      >
        <nav aria-label="Mobil menü" className="container-x py-3">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 text-[1.02rem] font-medium text-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppCTA
            message={waMessages.header}
            variant="dark"
            size="md"
            className="my-4 w-full sm:hidden"
          >
            WhatsApp'tan yazın
          </WhatsAppCTA>
        </nav>
      </div>
    </header>
  );
}
