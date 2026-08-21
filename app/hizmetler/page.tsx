import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Breadcrumb from "@/components/Breadcrumb";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { Icon, IconArrow } from "@/components/Icons";
import { Eyebrow, revealDelay } from "@/components/Section";
import { site, waMessages } from "@/lib/content";
import { serviceBySlug, services, servicesIndex } from "@/lib/services";

export const metadata: Metadata = {
  title: servicesIndex.metaTitle,
  description: servicesIndex.metaDescription,
  alternates: { canonical: `/${servicesIndex.slug}` },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: `${site.url}/${servicesIndex.slug}`,
    siteName: site.name,
    title: `${servicesIndex.metaTitle} — ${site.name}`,
    description: servicesIndex.metaDescription,
  },
};

export default function ServicesPage() {
  const base = `${site.url}/${servicesIndex.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana sayfa", item: site.url },
        { "@type": "ListItem", position: 2, name: servicesIndex.eyebrow, item: base },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: servicesIndex.metaTitle,
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.navLabel,
        url: `${base}/${s.slug}`,
      })),
    },
  ];

  return (
    <>
      <Header forceSolid />
      <main id="icerik" className="bg-bg">
        <div className="container-x max-w-[1000px] py-12 md:py-16">
          <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: servicesIndex.eyebrow }]} />
          <div className="reveal max-w-[62ch]">
            <Eyebrow>{servicesIndex.eyebrow}</Eyebrow>
            <h1 className="text-[1.95rem] leading-[1.14] text-text sm:text-[2.5rem]">{servicesIndex.h1}</h1>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-muted-strong">{servicesIndex.intro}</p>
          </div>

          {servicesIndex.groups.map((group, gi) => (
            <section key={group.title} aria-labelledby={`grup-${gi}`} className="mt-14">
              <h2
                id={`grup-${gi}`}
                className="reveal mb-6 flex items-center gap-3 text-[1.15rem] font-bold text-text sm:text-[1.3rem]"
              >
                <span className="h-px w-6 shrink-0 bg-green-400" />
                {group.title}
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
                {group.slugs.map((slug, i) => {
                  const s = serviceBySlug(slug);
                  if (!s) return null;
                  return (
                    <li key={slug} className="reveal" style={revealDelay(i)}>
                      <a
                        href={`/${servicesIndex.slug}/${s.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 shadow-soft transition-colors hover:border-green-400 sm:p-7"
                      >
                        <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                          <Icon name={s.icon} size={24} strokeWidth={1.5} />
                        </span>
                        <h3 className="text-[1.08rem] font-bold leading-snug text-text">{s.navLabel}</h3>
                        <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted-strong">
                          {s.metaDescription}
                        </p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.9rem] font-semibold text-green-800">
                          Ayrıntılar
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            <IconArrow size={17} />
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          <div className="reveal mt-16 rounded-2xl border border-line bg-cream/60 p-7 sm:p-9">
            <h2 className="text-[1.2rem] font-bold text-text sm:text-[1.35rem]">
              Hangisinin size uygun olduğundan emin değil misiniz?
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.98rem] leading-relaxed text-muted-strong">
              Kulübünüzün işleyişini konuşalım, hangi hizmetin anlamlı olduğunu birlikte belirleyelim.
            </p>
            <WhatsAppCTA message={waMessages.hero} variant="dark" size="md" className="mt-6">
              WhatsApp'tan yazın
            </WhatsAppCTA>
          </div>
        </div>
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
