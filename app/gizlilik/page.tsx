import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";
import { Eyebrow } from "@/components/Section";
import { company, contact, privacy, site } from "@/lib/content";

export const metadata: Metadata = {
  title: privacy.metaTitle,
  description: privacy.metaDescription,
  alternates: { canonical: `/${privacy.slug}` },
  openGraph: {
    type: "article",
    locale: site.locale,
    url: `${site.url}/${privacy.slug}`,
    siteName: site.name,
    title: `${privacy.metaTitle} — ${site.name}`,
    description: privacy.metaDescription,
  },
};

function CompanyBlock() {
  return (
    <address className="mt-5 rounded-2xl border border-line bg-cream/60 p-5 not-italic sm:p-6">
      <p className="font-display text-[1.05rem] font-extrabold text-text">{company.legalName}</p>
      <dl className="mt-3 grid gap-x-8 gap-y-2 text-[0.94rem] leading-relaxed sm:grid-cols-[auto_1fr]">
        <dt className="text-muted-strong">{company.taxNumberLabel}</dt>
        <dd className="text-text/85">{company.taxNumber}</dd>
        <dt className="text-muted-strong">Vergi dairesi</dt>
        <dd className="text-text/85">{company.taxOffice}</dd>
        <dt className="text-muted-strong">Adres</dt>
        <dd className="text-text/85">
          {company.street}
          <br />
          {company.district} / {company.city}, {company.country}
        </dd>
        <dt className="text-muted-strong">E-posta</dt>
        <dd>
          <a
            href={`mailto:${contact.email}`}
            className="link-underline text-green-800 transition-colors hover:text-green-700"
          >
            {contact.email}
          </a>
        </dd>
      </dl>
    </address>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Header forceSolid />
      <main id="icerik" className="bg-bg">
        <div className="container-x max-w-[820px] py-14 md:py-20">
          <a
            href="/"
            className="link-underline mb-8 inline-flex items-center gap-2 text-[0.92rem] font-medium text-green-800"
          >
            <span className="rotate-180">
              <IconArrow size={17} />
            </span>
            {privacy.backLabel}
          </a>

          <div className="reveal">
            <Eyebrow>{privacy.updatedLabel}: {privacy.updatedAt}</Eyebrow>
            <h1 className="text-[1.85rem] leading-[1.14] text-text sm:text-[2.3rem]">
              {privacy.title}
            </h1>
            <p className="mt-5 text-[1rem] leading-relaxed text-muted-strong">{privacy.intro}</p>
          </div>

          {/* İçindekiler */}
          <nav aria-label="Bölümler" className="reveal mt-10">
            <ul className="flex flex-wrap gap-2">
              {privacy.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="inline-flex rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.85rem] font-medium text-text/80 transition-colors hover:border-green-400 hover:text-green-800"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-12 flex flex-col gap-11">
            {privacy.sections.map((sec) => (
              <section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-baslik`} className="reveal">
                <h2
                  id={`${sec.id}-baslik`}
                  className="text-[1.2rem] font-bold leading-snug text-text sm:text-[1.35rem]"
                >
                  {sec.title}
                </h2>
                {sec.paragraphs.map((par) => (
                  <p key={par} className="mt-3.5 text-[0.98rem] leading-relaxed text-muted-strong">
                    {par}
                  </p>
                ))}
                {"company" in sec && sec.company ? <CompanyBlock /> : null}
                {"list" in sec && sec.list ? (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {sec.list.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-green-400"
                        />
                        <span className="text-[0.98rem] leading-relaxed text-muted-strong">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
