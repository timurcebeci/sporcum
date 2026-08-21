"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { hero } from "@/lib/content";
import { IconClose, IconPlay } from "./Icons";

/**
 * Tanıtım videosunu modal içinde açar. Bu bileşen yalnızca video dosyası
 * gerçekten varsa render edilir (bkz. components/Hero.tsx) — kırık link kalmaz.
 */
export default function VideoModal() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    videoRef.current?.pause();
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
        return;
      }
      if (e.key !== "Tab") return;

      // Odağı modalın içinde tut
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], video, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    videoRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-12 select-none items-center justify-center gap-2.5 rounded-full border border-white/30 px-5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5 md:h-[54px] md:px-7 md:text-base"
      >
        <IconPlay size={19} />
        <span>{hero.secondaryCta}</span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,55,44,0.72)] p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={hero.videoTitle}
            className="relative w-full max-w-3xl"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Videoyu kapat"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
            >
              <IconClose size={19} />
            </button>
            <video
              ref={videoRef}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-2xl bg-black shadow-lift"
            >
              <source src={hero.videoSrc} type="video/mp4" />
              Tarayıcınız video oynatmayı desteklemiyor.
            </video>
          </div>
        </div>
      ) : null}
    </>
  );
}
