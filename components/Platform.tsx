import { platform, waMessages } from "@/lib/content";
import { Icon, type IconName } from "./Icons";
import { SectionHeading, revealDelay } from "./Section";
import WhatsAppCTA from "./WhatsAppCTA";

export default function Platform() {
  return (
    <section
      id={platform.id}
      aria-labelledby="platform-baslik"
      className="section bg-paper"
    >
      <div className="container-x">
        <SectionHeading
          id="platform-baslik"
          eyebrow={platform.eyebrow}
          title={platform.title}
          sub={platform.sub}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {platform.items.map((item, i) => (
            <li
              key={item.title}
              className="reveal group rounded-2xl border border-line bg-cream/45 p-6 transition-colors duration-300 hover:border-green-400 hover:bg-green-50/50"
              style={revealDelay(i, 50)}
            >
              <span className="mb-5 inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-green-50 text-green-700 transition-colors duration-300 group-hover:bg-paper">
                <Icon name={item.icon as IconName} size={26} strokeWidth={1.5} />
              </span>
              <h3 className="text-[1.02rem] font-bold leading-snug text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-strong">
                {item.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-11">
          <WhatsAppCTA message={waMessages.platform} variant="dark" size="md">
            Platformu WhatsApp'tan sorun
          </WhatsAppCTA>
        </div>
      </div>
    </section>
  );
}
