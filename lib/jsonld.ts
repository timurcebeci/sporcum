import { company, contact, faq, pricing, privacy, site } from "./content";

/**
 * JSON-LD şemaları. FAQPage metinleri lib/content.ts içindeki SSS
 * bölümüyle birebir aynıdır — ikisi tek kaynaktan beslenir.
 */

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: company.legalName,
  url: site.url,
  description: site.longDescription,
  email: contact.email,
  taxID: company.taxNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    addressLocality: company.district,
    addressRegion: company.city,
    addressCountry: company.countryCode,
  },
  areaServed: { "@type": "Country", name: "Türkiye" },
  sameAs: [contact.instagramUrl],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contact.email,
      url: `https://wa.me/${contact.whatsappNumber}`,
      availableLanguage: ["tr"],
    },
  ],
};

export const softwareApplicationLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/#software`,
  name: site.name,
  url: site.url,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "tr",
  description:
    "Spor okulları ve kulüpler için yapay zeka destekli yönetim platformu: sporcu kartları, gruplar ve dersler, yoklama, ders takvimi, tahsilat ve borç takibi, gelir-gider ve kasa, ürün ve stok, raporlar ve lead hunisi.",
  publisher: { "@id": `${site.url}/#organization` },
  featureList: [
    "Sporcu kartları",
    "Gruplar ve dersler",
    "Yoklama",
    "Ders takvimi, kamp ve turnuva",
    "Tahsilat ve borç takibi",
    "Gelir-gider ve kasa",
    "Ürün ve stok",
    "Raporlar ve lead hunisi",
  ],
  offers: [
    {
      "@type": "Offer",
      name: pricing.platform.plans[0].name,
      price: "25000",
      priceCurrency: "TRY",
      category: "Yönetim platformu",
      description: "1 yıllık kullanım. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: pricing.platform.plans[1].name,
      price: "40000",
      priceCurrency: "TRY",
      category: "Yönetim platformu",
      description: "2 yıllık kullanım, yıllık 20.000 ₺'ye denk gelir. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "Yapay zeka asistanı",
      price: "79",
      priceCurrency: "USD",
      category: "Aylık hizmet",
      description: "Aylık. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "Web sitesi — sıfırdan inşa",
      price: "999",
      priceCurrency: "USD",
      category: "Tek seferlik",
      description: "Tek seferlik. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "SEO",
      price: "49",
      priceCurrency: "USD",
      category: "Aylık hizmet",
      description: "Aylık. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "GEO — yapay zeka arama uyumu",
      price: "49",
      priceCurrency: "USD",
      category: "Aylık hizmet",
      description: "Aylık. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "SEO + GEO paket",
      price: "79",
      priceCurrency: "USD",
      category: "Aylık hizmet",
      description: "Aylık. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "Kreatif prodüksiyon",
      price: "299",
      priceCurrency: "USD",
      category: "Aylık hizmet",
      description: "Aylık. Fiyata KDV dahil değildir.",
    },
    {
      "@type": "Offer",
      name: "Meta reklam paneli yönetimi",
      price: "99",
      priceCurrency: "USD",
      category: "Aylık hizmet",
      description: "Aylık. Fiyata KDV dahil değildir.",
    },
  ],
};

export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/#faq`,
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/** Her sayfada basılır — site geneli varlıklar. */
export const siteJsonLd = [organizationLd, softwareApplicationLd];

/** Yalnızca ana sayfada basılır. Hizmet sayfalarının kendi FAQPage şeması var;
 *  aynı URL'de iki FAQPage bulunmamalı. */
export const homeJsonLd = [faqLd];
