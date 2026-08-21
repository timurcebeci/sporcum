"use client";

import { useEffect } from "react";

/**
 * Scroll'da yumuşak beliriş. `.reveal` sınıfına sahip her öğeyi izler,
 * görünür olduğunda `.is-visible` ekler. prefers-reduced-motion varsa
 * hiç çalışmaz — CSS zaten öğeleri görünür bırakır.
 */
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("no-js");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (reduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return null;
}
