import { pricing } from "@/lib/content";
import type { Service } from "@/lib/services";
import { IconTick } from "./Icons";

function Row({ name, price, note, badge }: { name: string; price: string; note?: string; badge?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-line bg-cream/45 p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[1rem] font-semibold text-text">{name}</p>
        {badge ? (
          <span className="shrink-0 rounded-full bg-green-400 px-3 py-1 text-[0.72rem] font-bold text-green-900">
            {badge}
          </span>
        ) : null}
      </div>
      <p className="mt-2 font-display text-[1.85rem] font-extrabold leading-none text-green-800 sm:text-[2.1rem]">
        {price}
      </p>
      {note ? <p className="mt-1.5 text-[0.9rem] text-muted-strong">{note}</p> : null}
    </div>
  );
}

/** Fiyatlar tek kaynaktan: lib/content.ts → pricing */
export default function ServicePrice({ priceKey }: { priceKey: Service["priceKey"] }) {
  if (priceKey === "platform") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {pricing.platform.plans.map((p) => (
          <Row key={p.name} name={p.name} price={p.price} note={p.note || undefined} badge={p.badge || undefined} />
        ))}
      </div>
    );
  }
  if (priceKey === "assistant") {
    return <Row name={pricing.assistant.title} price={pricing.assistant.price} note={pricing.assistant.text} />;
  }
  if (priceKey === "website") {
    return (
      <Row
        name={pricing.website.title}
        price={pricing.website.price}
        note={`${pricing.website.priceNote} — kapsamın tamamı dahildir`}
      />
    );
  }
  if (priceKey === "seoGeo") {
    return (
      <ul className="grid items-stretch gap-4 lg:grid-cols-3">
        {pricing.seoGeo.cards.map((c) => (
          <li
            key={c.name}
            className={`flex flex-col rounded-2xl p-6 sm:p-7 ${
              c.featured
                ? "on-dark border border-green-800 bg-green-900 text-cream shadow-lift"
                : "border border-line bg-cream/45"
            }`}
          >
            {c.badge ? (
              <span className="mb-4 self-start rounded-full bg-green-400 px-3 py-1 text-[0.72rem] font-bold text-green-900">
                {c.badge}
              </span>
            ) : null}
            <p className={`text-[1rem] font-semibold leading-snug ${c.featured ? "text-cream" : "text-text"}`}>
              {c.name}
            </p>
            <p
              className={`mt-3 font-display text-[1.7rem] font-extrabold leading-none ${
                c.featured ? "text-green-400" : "text-green-800"
              }`}
            >
              {c.price}
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {c.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span className={`mt-[3px] shrink-0 ${c.featured ? "text-green-400" : "text-green-600"}`}>
                    <IconTick size={17} />
                  </span>
                  <span className={`text-[0.92rem] leading-relaxed ${c.featured ? "text-cream/80" : "text-text/85"}`}>
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    );
  }
  const svc = priceKey === "creative" ? pricing.services[0] : pricing.services[1];
  return <Row name={svc.title} price={svc.price} />;
}
