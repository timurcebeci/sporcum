import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Breadcrumb from "@/components/Breadcrumb";
import ServicePrice from "@/components/ServicePrice";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { Icon, IconChevron, IconTick, type IconName } from "@/components/Icons";
import { sketches, type SketchName, PitchMotif } from "@/components/Decor";
import { Eyebrow, revealDelay } from "@/components/Section";
import { ai, platform, pricing, site } from "@/lib/content";
import { serviceBySlug, services, servicesIndex } from "@/lib/services";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const svc = serviceBySlug(slug);
  if (!svc) return {};
  const url = `/${servicesIndex.slug}/${svc.slug}`;
  return {
    title: svc.metaTitle,
    description: svc.metaDescription,
    keywords: [...svc.keywords],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: site.locale,
      url: `${site.url}${url}`,
      siteName: site.name,
      title: `${svc.metaTitle} — ${site.name}`,
      description: svc.metaDescription,
    },
  };
}

/** features.items boşsa içerik lib/content.ts'ten gelir — tek kaynak korunur. */
function featureItems(svc: NonNullable<ReturnType<typeof serviceBySlug>>) {
  if (svc.features.items.length) return svc.features.items;
  if (svc.priceKey === "platform") return platform.items.map((i) => ({ ...i, icon: i.icon as IconName }));
  if (svc.priceKey === "assistant") return ai.channels.map((c) => ({ ...c, icon: c.icon as IconName }));
  if (svc.priceKey === "website")
    return pricing.website.scope.map((t) => ({ icon: "check" as IconName, title: t, text: "" }));
  return [];
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const svc = serviceBySlug(slug);
  if (!svc) notFound();

  const base = `${site.url}/${servicesIndex.slug}`;
  const Sketch = svc.sketch ? sketches[svc.sketch as SketchName] : null;
  const feats = featureItems(svc);
  const isScopeList = svc.priceKey === "website";

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: svc.h1,
      description: svc.metaDescription,
      serviceType: svc.navLabel,
      url: `${base}/${svc.slug}`,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: { "@type": "Country", name: "Türkiye" },
      audience: { "@type": "Audience", audienceType: "Spor okulları ve kulüpler" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana sayfa", item: site.url },
        { "@type": "ListItem", position: 2, name: servicesIndex.eyebrow, item: base },
        { "@type": "ListItem", position: 3, name: svc.navLabel, item: `${base}/${svc.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: svc.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <Header forceSolid />
      <main id="icerik">
        {/* Başlık */}
        <section aria-labelledby="hizmet-baslik" className="border-b border-line bg-cream">
          <div className="container-x max-w-[980px] py-12 md:py-16">
            <Breadcrumb
              items={[
                { label: "Ana sayfa", href: "/" },
                { label: servicesIndex.eyebrow, href: `/${servicesIndex.slug}` },
                { label: svc.navLabel },
              ]}
            />
            <div className="reveal grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
              <div>
                <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                  <Icon name={svc.icon} size={27} strokeWidth={1.5} />
                </span>
                <Eyebrow>{svc.eyebrow}</Eyebrow>
                <h1 id="hizmet-baslik" className="text-[1.9rem] leading-[1.14] text-text sm:text-[2.4rem]">
                  {svc.h1}
                </h1>
                {svc.intro.map((p) => (
                  <p key={p} className="mt-5 text-[1rem] leading-relaxed text-muted-strong">
                    {p}
                  </p>
                ))}
                <WhatsAppCTA message={svc.waMessage} variant="dark" size="lg" className="mt-8">
                  WhatsApp'tan bilgi al
                </WhatsAppCTA>
              </div>
              {Sketch ? (
                <Sketch
                  aria-hidden="true"
                  className="w-full rounded-2xl border border-line bg-paper p-6 text-green-700/70 lg:mt-4"
                />
              ) : null}
            </div>
          </div>
        </section>

        {/* Kapsam / özellikler */}
        {feats.length ? (
          <section aria-labelledby="kapsam-baslik" className="section bg-paper">
            <div className="container-x max-w-[980px]">
              <h2 id="kapsam-baslik" className="reveal text-[1.55rem] leading-snug text-text sm:text-[1.95rem]">
                {svc.features.title}
              </h2>
              {svc.features.sub ? (
                <p className="reveal mt-3 max-w-[60ch] text-[1rem] leading-relaxed text-muted-strong">
                  {svc.features.sub}
                </p>
              ) : null}
              {isScopeList ? (
                <ul className="mt-9 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {feats.map((f, i) => (
                    <li key={f.title} className="reveal flex items-start gap-2.5" style={revealDelay(i, 40)}>
                      <span className="mt-[3px] shrink-0 text-green-600">
                        <IconTick size={17} />
                      </span>
                      <span className="text-[0.96rem] leading-relaxed text-text/85">{f.title}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
                  {feats.map((f, i) => (
                    <li
                      key={f.title}
                      className="reveal rounded-2xl border border-line bg-cream/45 p-6"
                      style={revealDelay(i, 50)}
                    >
                      <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                        <Icon name={f.icon} size={22} strokeWidth={1.5} />
                      </span>
                      <h3 className="text-[1.02rem] font-bold leading-snug text-text">{f.title}</h3>
                      {f.text ? (
                        <p className="mt-2 text-[0.93rem] leading-relaxed text-muted-strong">{f.text}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ) : null}

        {/* Kimler için */}
        <section aria-labelledby="kitle-baslik" className="on-dark section relative overflow-hidden bg-green-900 text-cream">
          <PitchMotif className="pointer-events-none absolute -right-28 -top-16 hidden w-[520px] text-cream/[0.05] lg:block" />
          <div className="container-x relative max-w-[980px]">
            <h2 id="kitle-baslik" className="reveal text-[1.55rem] leading-snug text-cream sm:text-[1.95rem]">
              {svc.audience.title}
            </h2>
            <ul className="reveal mt-8 flex flex-col gap-3.5">
              {svc.audience.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-[3px] shrink-0 text-green-400">
                    <IconTick size={18} />
                  </span>
                  <span className="text-[1rem] leading-relaxed text-cream/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Süreç */}
        {svc.process ? (
          <section aria-labelledby="surec-baslik" className="section bg-cream">
            <div className="container-x max-w-[980px]">
              <h2 id="surec-baslik" className="reveal text-[1.55rem] leading-snug text-text sm:text-[1.95rem]">
                {svc.process.title}
              </h2>
              <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {svc.process.items.map((s, i) => (
                  <li key={s.n} className="reveal" style={revealDelay(i, 70)}>
                    <span
                      aria-hidden="true"
                      className="mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-green-400 text-[0.78rem] font-bold text-green-700"
                    >
                      {s.n}
                    </span>
                    <h3 className="text-[1rem] font-bold leading-snug text-text">{s.title}</h3>
                    <p className="mt-2 text-[0.93rem] leading-relaxed text-muted-strong">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {/* Fiyat */}
        <section aria-labelledby="fiyat-baslik" className="section bg-paper">
          <div className="container-x max-w-[980px]">
            <h2 id="fiyat-baslik" className="reveal text-[1.55rem] leading-snug text-text sm:text-[1.95rem]">
              Fiyat
            </h2>
            <div className="reveal mt-8">
              <ServicePrice priceKey={svc.priceKey} />
            </div>
            <p className="reveal mt-6 text-[0.875rem] leading-relaxed text-muted-strong">
              <strong className="font-semibold text-text">{pricing.footnoteStrong}</strong> {pricing.footnoteRest}
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <WhatsAppCTA message={svc.waMessage} variant="dark" size="md">
                WhatsApp'tan bilgi al
              </WhatsAppCTA>
              <a
                href="/#fiyatlar"
                className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-paper px-5 text-[0.95rem] font-semibold text-text transition-colors hover:border-green-600"
              >
                Tüm fiyatlar
              </a>
            </div>
          </div>
        </section>

        {/* SSS */}
        <section aria-labelledby="sss-baslik" className="section bg-cream">
          <div className="container-x max-w-[980px]">
            <h2 id="sss-baslik" className="reveal text-[1.55rem] leading-snug text-text sm:text-[1.95rem]">
              Sık sorulan sorular
            </h2>
            <ul className="mt-9 flex flex-col gap-3">
              {svc.faq.map((f, i) => (
                <li key={f.q} className="reveal" style={revealDelay(i, 45)}>
                  <details className="group overflow-hidden rounded-2xl border border-line bg-paper shadow-soft">
                    <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:px-7">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700"
                      >
                        <Icon name="question" size={19} strokeWidth={1.5} />
                      </span>
                      <h3 className="flex-1 text-[1rem] font-bold leading-snug text-text">{f.q}</h3>
                      <span className="shrink-0 text-green-700 transition-transform duration-300 group-open:-rotate-180">
                        <IconChevron size={21} />
                      </span>
                    </summary>
                    <p className="border-t border-line px-5 py-5 text-[0.95rem] leading-relaxed text-muted-strong sm:px-7 sm:pl-[4.75rem]">
                      {f.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* İlgili hizmetler */}
        <section aria-labelledby="ilgili-baslik" className="section bg-paper">
          <div className="container-x max-w-[980px]">
            <h2 id="ilgili-baslik" className="reveal text-[1.35rem] leading-snug text-text sm:text-[1.6rem]">
              İlgili hizmetler
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {svc.related.map((r, i) => {
                const rel = serviceBySlug(r);
                if (!rel) return null;
                return (
                  <li key={r} className="reveal" style={revealDelay(i)}>
                    <a
                      href={`/${servicesIndex.slug}/${rel.slug}`}
                      className="flex h-full items-start gap-4 rounded-2xl border border-line bg-cream/45 p-6 transition-colors hover:border-green-400"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                        <Icon name={rel.icon} size={22} strokeWidth={1.5} />
                      </span>
                      <span>
                        <span className="block text-[1.02rem] font-bold text-text">{rel.navLabel}</span>
                        <span className="mt-1.5 block text-[0.92rem] leading-relaxed text-muted-strong">
                          {rel.metaDescription}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Reveal />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </>
  );
}
