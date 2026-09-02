import fs from "node:fs";
import path from "node:path";
import { hero, waMessages } from "@/lib/content";
import WhatsAppCTA from "./WhatsAppCTA";
import VideoModal from "./VideoModal";
import { LogoMark } from "./Logo";
import { PitchMotif } from "./Decor";

/** Tanıtım videosu public/ altında gerçekten var mı? Yoksa buton hiç basılmaz. */
function videoExists() {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "spor7-24-tanitim.mp4"));
  } catch {
    return false;
  }
}

function PanelMockup() {
  const m = hero.mock;
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-white/10 bg-paper shadow-lift"
    >
      <div className="flex min-h-[300px] sm:min-h-[344px]">
        {/* sol menü çubuğu */}
        <div className="flex w-[92px] shrink-0 flex-col gap-1 bg-green-900 p-3 sm:w-[132px] sm:p-4">
          <div className="mb-3 flex items-center gap-1.5 text-green-400">
            <LogoMark size={18} />
            <span className="hidden font-display text-[0.78rem] font-extrabold text-cream sm:inline">
              {m.brand}
            </span>
          </div>
          {m.menu.map((item, i) => (
            <div
              key={item}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.66rem] font-medium sm:text-[0.74rem] ${
                i === 1
                  ? "bg-white/10 text-cream"
                  : "text-cream/55"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  i === 1 ? "bg-green-400" : "bg-cream/30"
                }`}
              />
              {item}
            </div>
          ))}
        </div>

        {/* sağ içerik alanı */}
        <div className="min-w-0 flex-1 bg-paper p-3.5 sm:p-5">
          <div className="mb-3.5">
            <p className="font-display text-[0.95rem] font-extrabold text-text sm:text-[1.05rem]">
              {m.pageTitle}
            </p>
            <p className="text-[0.68rem] text-muted-strong sm:text-[0.76rem]">{m.pageSub}</p>
          </div>

          {/* iki istatistik kartı */}
          <div className="mb-3.5 grid grid-cols-2 gap-2 sm:gap-3">
            {m.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-line bg-cream/60 px-2.5 py-2 sm:px-3.5 sm:py-2.5"
              >
                <p className="text-[0.62rem] uppercase tracking-wide text-muted-strong sm:text-[0.66rem]">
                  {s.label}
                </p>
                <p className="font-display text-[1.15rem] font-extrabold leading-tight text-green-800 sm:text-[1.5rem]">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          {/* öğrenci tablosu */}
          <div className="overflow-hidden rounded-xl border border-line">
            <div className="grid grid-cols-[1fr_1fr_auto] gap-2 border-b border-line bg-cream/50 px-2.5 py-1.5 text-[0.6rem] uppercase tracking-wide text-muted-strong sm:px-3.5 sm:py-2 sm:text-[0.66rem]">
              {m.columns.map((c) => (
                <span key={c} className="last:text-right">
                  {c}
                </span>
              ))}
            </div>
            {m.rows.map((r) => (
              <div
                key={r.name}
                className="grid grid-cols-[1fr_1fr_auto] items-center gap-2 border-b border-line px-2.5 py-[7px] text-[0.68rem] last:border-0 sm:px-3.5 sm:py-2.5 sm:text-[0.78rem]"
              >
                <span className="truncate font-medium text-text">{r.name}</span>
                <span className="truncate text-muted-strong">{r.group}</span>
                <span className="justify-self-end rounded-full bg-green-50 px-2 py-0.5 text-[0.58rem] font-semibold text-green-700 sm:text-[0.66rem]">
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const showVideo = videoExists();

  return (
    <section
      id="top"
      aria-labelledby="hero-baslik"
      className="on-dark relative -mt-[68px] overflow-hidden bg-green-900 pt-[68px] text-cream"
    >
      <PitchMotif className="pointer-events-none absolute -right-24 -top-16 hidden w-[620px] text-cream/[0.055] lg:block" />
      <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-16 lg:py-28">
        <div className="reveal">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-[0.78rem] font-medium text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-baslik"
            className="max-w-[19ch] text-[2.05rem] leading-[1.1] text-cream sm:text-[2.6rem] lg:text-[3.15rem]"
          >
            {hero.h1}
          </h1>

          <p className="mt-6 max-w-[56ch] text-[1rem] leading-relaxed text-cream/75 sm:text-[1.06rem]">
            {hero.sub}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppCTA message={waMessages.demo} variant="solid" size="lg">
              {hero.primaryCta}
            </WhatsAppCTA>
            {showVideo ? <VideoModal /> : null}
          </div>
        </div>

        <div className="reveal lg:pl-4" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <PanelMockup />
        </div>
      </div>
    </section>
  );
}
