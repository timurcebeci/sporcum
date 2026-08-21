import { faq, waMessages } from "@/lib/content";
import { Icon, IconChevron } from "./Icons";
import { SectionHeading, revealDelay } from "./Section";
import WhatsAppCTA from "./WhatsAppCTA";

/** <details> tabanlı — JavaScript olmadan da açılıp kapanır. */
export default function Faq() {
  return (
    <section id={faq.id} aria-labelledby="sss-baslik" className="section bg-cream">
      <div className="container-x">
        <SectionHeading
          id="sss-baslik"
          eyebrow={faq.eyebrow}
          title={faq.title}
          sub={faq.sub}
        />

        <ul className="mt-12 flex flex-col gap-3">
          {faq.items.map((item, i) => (
            <li key={item.q} className="reveal" style={revealDelay(i, 50)}>
              <details className="group overflow-hidden rounded-2xl border border-line bg-paper shadow-soft">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:px-7">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700"
                  >
                    <Icon name="question" size={19} strokeWidth={1.5} />
                  </span>
                  <h3 className="flex-1 text-[1rem] font-bold leading-snug text-text sm:text-[1.06rem]">
                    {item.q}
                  </h3>
                  <span className="shrink-0 text-green-700 transition-transform duration-300 group-open:-rotate-180">
                    <IconChevron size={21} />
                  </span>
                </summary>
                <p className="border-t border-line px-5 py-5 text-[0.95rem] leading-relaxed text-muted-strong sm:px-7 sm:pl-[4.75rem]">
                  {item.a}
                </p>
              </details>
            </li>
          ))}
        </ul>

        <div className="reveal mt-9">
          <WhatsAppCTA message={waMessages.hero} variant="ghost" size="md">
            Başka bir sorunuz mu var? WhatsApp'tan yazın
          </WhatsAppCTA>
        </div>
      </div>
    </section>
  );
}
