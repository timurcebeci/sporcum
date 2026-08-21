import { steps } from "@/lib/content";
import { Icon, type IconName } from "./Icons";
import { SectionHeading, revealDelay } from "./Section";
import { PitchMotif } from "./Decor";

export default function Steps() {
  return (
    <section
      id={steps.id}
      aria-labelledby="adim-baslik"
      className="on-dark section relative overflow-hidden bg-green-900 text-cream"
    >
      <PitchMotif className="pointer-events-none absolute -right-28 -bottom-20 hidden w-[540px] text-cream/[0.05] lg:block" />
      <div className="container-x relative">
        <SectionHeading
          id="adim-baslik"
          eyebrow={steps.eyebrow}
          title={steps.title}
          sub={steps.sub}
          dark
        />

        <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
          {/* yatay bağlantı çizgisi — mobilde gizli */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[13px] hidden h-px bg-white/15 md:block"
          />
          {steps.items.map((item, i) => (
            <li
              key={item.n}
              className="reveal relative pl-8 md:pl-0 md:pt-11"
              style={revealDelay(i, 90)}
            >
              {/* dikey çizgi — yalnızca mobil */}
              <span
                aria-hidden="true"
                className="absolute left-[13px] top-7 h-[calc(100%+2rem)] w-px bg-white/15 md:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 flex h-[27px] w-[27px] items-center justify-center rounded-full border border-green-400 bg-green-900 text-[0.7rem] font-bold text-green-400"
              >
                {item.n}
              </span>
              <span
                aria-hidden="true"
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-green-400"
              >
                <Icon name={item.icon as IconName} size={24} strokeWidth={1.5} />
              </span>
              <h3 className="text-[1.05rem] font-bold leading-snug text-cream">
                {item.title}
              </h3>
              <p className="mt-2.5 max-w-[40ch] text-[0.93rem] leading-relaxed text-cream/68">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
