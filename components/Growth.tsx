import { growth, waMessages } from "@/lib/content";
import { Icon, type IconName } from "./Icons";
import { sketches, type SketchName } from "./Decor";
import { SectionHeading, revealDelay } from "./Section";
import WhatsAppCTA from "./WhatsAppCTA";

export default function Growth() {
  return (
    <section
      id={growth.id}
      aria-labelledby="buyume-baslik"
      className="section bg-cream"
    >
      <div className="container-x">
        <SectionHeading
          id="buyume-baslik"
          eyebrow={growth.eyebrow}
          title={growth.title}
          sub={growth.sub}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {growth.items.map((item, i) => {
            const Sketch = sketches[item.sketch as SketchName];
            return (
            <li
              key={item.title}
              className="reveal flex flex-col rounded-2xl border border-line bg-paper p-6 shadow-soft sm:p-7"
              style={revealDelay(i)}
            >
              <Sketch
                aria-hidden="true"
                className="mb-6 w-full rounded-xl border border-line bg-cream/60 p-4 text-green-700/70 sm:p-5"
              />
              <div className="mb-3 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <Icon name={item.icon as IconName} size={21} />
                </span>
                <h3 className="text-[1.08rem] font-bold text-text">{item.title}</h3>
              </div>
              <p className="text-[0.95rem] leading-relaxed text-muted-strong">
                {item.text}
              </p>
              {item.title === "SEO ve GEO" ? (
                <p className="mt-4 rounded-xl border-l-2 border-green-400 bg-green-50/60 px-4 py-3 text-[0.9rem] leading-relaxed text-green-800">
                  {growth.geoNote}
                </p>
              ) : null}
              <WhatsAppCTA
                message={waMessages[item.wa]}
                variant="ghost"
                size="sm"
                className="mt-auto self-start pt-6"
              >
                Bilgi al
              </WhatsAppCTA>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
