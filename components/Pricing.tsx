import { pricing, waMessages } from "@/lib/content";
import { Icon, IconTick, type IconName } from "./Icons";
import { SectionHeading, revealDelay } from "./Section";
import WhatsAppCTA from "./WhatsAppCTA";

function GroupTitle({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <h3 className="reveal mb-6 flex items-center gap-3 text-[1.15rem] font-bold text-text sm:text-[1.25rem]">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-cream/60 text-green-700">
        <Icon name={icon} size={22} strokeWidth={1.5} />
      </span>
      {children}
    </h3>
  );
}

export default function Pricing() {
  return (
    <section
      id={pricing.id}
      aria-labelledby="fiyat-baslik"
      className="section bg-paper"
    >
      <div className="container-x">
        <SectionHeading
          id="fiyat-baslik"
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          sub={pricing.sub}
        />

        {/* Yönetim platformu */}
        <div className="mt-14">
          <GroupTitle icon={pricing.platform.icon}>{pricing.platform.title}</GroupTitle>
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {pricing.platform.plans.map((plan, i) => (
              <li
                key={plan.name}
                className="reveal flex flex-col rounded-2xl border border-line bg-cream/45 p-6 sm:p-7"
                style={revealDelay(i)}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[1rem] font-semibold text-text">{plan.name}</p>
                  {plan.badge ? (
                    <span className="shrink-0 rounded-full bg-green-400 px-3 py-1 text-[0.72rem] font-bold text-green-900">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 font-display text-[2rem] font-extrabold leading-none text-green-800 sm:text-[2.35rem]">
                  {plan.price}
                </p>
                {plan.note ? (
                  <p className="mt-2.5 text-[0.9rem] text-muted-strong">{plan.note}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {/* Yapay zeka asistanı */}
        <div className="mt-14">
          <GroupTitle icon={pricing.assistant.icon}>{pricing.assistant.title}</GroupTitle>
          <div className="reveal flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-cream/45 p-6 sm:flex-row sm:items-center sm:p-7">
            <p className="max-w-[46ch] text-[0.98rem] leading-relaxed text-muted-strong">
              {pricing.assistant.text}
            </p>
            <p className="font-display text-[1.9rem] font-extrabold leading-none text-green-800 sm:text-[2.1rem]">
              {pricing.assistant.price}
            </p>
          </div>
        </div>

        {/* Web sitesi */}
        <div className="mt-14">
          <GroupTitle icon={pricing.website.icon}>{pricing.website.title}</GroupTitle>
          <div className="reveal rounded-2xl border border-line bg-cream/45 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-display text-[2rem] font-extrabold leading-none text-green-800 sm:text-[2.35rem]">
                {pricing.website.price}
              </p>
              <p className="text-[0.95rem] text-muted-strong">{pricing.website.priceNote}</p>
            </div>

            <p className="mt-7 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-green-700">
              {pricing.website.scopeTitle}
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {pricing.website.scope.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <span className="mt-[3px] shrink-0 text-green-700">
                    <IconTick size={17} />
                  </span>
                  <span className="text-[0.94rem] leading-relaxed text-text/85">{s}</span>
                </li>
              ))}
            </ul>

            <WhatsAppCTA message={waMessages.website} variant="dark" size="md" className="mt-8">
              Web sitesi için bilgi al
            </WhatsAppCTA>
          </div>
        </div>

        {/* SEO ve GEO */}
        <div className="mt-14">
          <GroupTitle icon={pricing.seoGeo.icon}>{pricing.seoGeo.title}</GroupTitle>
          <ul className="grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
            {pricing.seoGeo.cards.map((card, i) => (
              <li
                key={card.name}
                className={`reveal flex flex-col rounded-2xl p-6 sm:p-7 ${
                  card.featured
                    ? "on-dark border border-green-800 bg-green-900 text-cream shadow-lift lg:-my-3 lg:py-10"
                    : "border border-line bg-cream/45"
                }`}
                style={revealDelay(i)}
              >
                {card.badge ? (
                  <span className="mb-4 self-start rounded-full bg-green-400 px-3 py-1 text-[0.72rem] font-bold text-green-900">
                    {card.badge}
                  </span>
                ) : null}
                <p
                  className={`text-[1rem] font-semibold leading-snug ${
                    card.featured ? "text-cream" : "text-text"
                  }`}
                >
                  {card.name}
                </p>
                <p
                  className={`mt-3 font-display text-[1.85rem] font-extrabold leading-none ${
                    card.featured ? "text-green-400" : "text-green-800"
                  }`}
                >
                  {card.price}
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {card.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className={`mt-[3px] shrink-0 ${
                          card.featured ? "text-green-400" : "text-green-700"
                        }`}
                      >
                        <IconTick size={17} />
                      </span>
                      <span
                        className={`text-[0.92rem] leading-relaxed ${
                          card.featured ? "text-cream/80" : "text-text/85"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <WhatsAppCTA
                  message={waMessages.seoGeo}
                  variant={card.featured ? "solid" : "ghost"}
                  size="sm"
                  className="mt-7 self-start"
                  ariaLabel={`${card.name} için WhatsApp'tan bilgi al`}
                >
                  Bilgi al
                </WhatsAppCTA>
              </li>
            ))}
          </ul>
        </div>

        {/* Kreatif prodüksiyon + Meta reklam */}
        <div className="mt-14">
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {pricing.services.map((s, i) => (
              <li
                key={s.title}
                className="reveal flex items-center justify-between gap-4 rounded-2xl border border-line bg-cream/45 p-6 sm:p-7"
                style={revealDelay(i)}
              >
                <div>
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Icon name={s.icon} size={22} />
                  </span>
                  <p className="text-[1rem] font-semibold text-text">{s.title}</p>
                  <WhatsAppCTA
                    message={waMessages[s.wa]}
                    variant="ghost"
                    size="sm"
                    className="mt-4"
                    ariaLabel={`${s.title} için WhatsApp'tan bilgi al`}
                  >
                    Bilgi al
                  </WhatsAppCTA>
                </div>
                <p className="shrink-0 font-display text-[1.65rem] font-extrabold leading-none text-green-800 sm:text-[1.85rem]">
                  {s.price}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="reveal mt-12 border-t border-line pt-6 text-[0.875rem] leading-relaxed text-muted-strong">
          <strong className="font-semibold text-text">{pricing.footnoteStrong}</strong>{" "}
          {pricing.footnoteRest}
        </p>

        <div className="reveal mt-8">
          <WhatsAppCTA message={waMessages.pricing} variant="dark" size="lg">
            {pricing.cta}
          </WhatsAppCTA>
        </div>
      </div>
    </section>
  );
}
