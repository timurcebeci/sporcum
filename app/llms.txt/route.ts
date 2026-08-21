import { services, servicesIndex } from "@/lib/services";
import { ai, closing, company, contact, faq, growth, platform, prerequisite, pricing, privacy, site, steps } from "@/lib/content";

/** Statik üretilir; sitemap gibi derleme anında dosyaya dönüşür. */
export const dynamic = "force-static";

/**
 * llms.txt — yapay zeka istemcilerinin siteyi tek istekte özetleyebilmesi için
 * düz metin döküm. İçerik lib/content.ts'ten gelir, fiyatlar tek kaynaktan.
 * Gelişmekte olan bir konvansiyondur (llmstxt.org), zorunlu bir standart değil.
 */
export function GET() {
  const L = (...lines: string[]) => lines.join("\n");

  const body = L(
    `# ${site.name}`,
    "",
    `> ${site.longDescription}`,
    "",
    `Alan adı: ${site.url} · Dil: Türkçe · Hedef kitle: Türkiye'deki spor okulu ve kulüp sahipleri`,
    `Sağlayıcı: ${company.legalName} (${company.taxNumberLabel} ${company.taxNumber}, ${company.taxOffice}), ${company.addressLine}`,
    "",
    "## Yönetim platformu",
    ...platform.items.map((i) => `- ${i.title}: ${i.text}`),
    "",
    "## Yapay zeka asistanı",
    ai.sub,
    ...ai.channels.map((c) => `- ${c.title}: ${c.text}`),
    "",
    "## Dijital büyüme hizmetleri",
    ...growth.items.map((i) => `- ${i.title}: ${i.text}`),
    `- GEO tanımı: ${growth.geoNote}`,
    "",
    "## Ön koşul",
    ...prerequisite.lines,
    "",
    "## Fiyatlar",
    `Platform fiyatları Türk lirası, dijital hizmetler Amerikan doları üzerindendir. ${pricing.footnoteStrong}`,
    ...pricing.platform.plans.map(
      (p) => `- ${pricing.platform.title} — ${p.name}: ${p.price}${p.note ? ` (${p.note})` : ""}`,
    ),
    `- ${pricing.assistant.title}: ${pricing.assistant.price}`,
    `- ${pricing.website.title}: ${pricing.website.price} (${pricing.website.priceNote}) — kapsam: ${pricing.website.scope.join("; ")}`,
    ...pricing.seoGeo.cards.map((c) => `- ${c.name}: ${c.price} — ${c.features.join("; ")}`),
    ...pricing.services.map((s) => `- ${s.title}: ${s.price}`),
    "",
    "## Nasıl başlanır",
    ...steps.items.map((s) => `${s.n}. ${s.title}: ${s.text}`),
    "",
    "## Sık sorulan sorular",
    ...faq.items.flatMap((f) => [`S: ${f.q}`, `C: ${f.a}`, ""]),
    "## İletişim",
    `- WhatsApp: https://wa.me/${contact.whatsappNumber}`,
    `- E-posta: ${contact.email}`,
    `- Instagram: ${contact.instagramUrl}`,
    `- ${closing.title}`,
    "",
    "## Sayfalar",
    `- ${site.url}/ — tanıtım, özellikler, fiyatlar, SSS`,
    `- ${site.url}/${servicesIndex.slug} — tüm hizmetler`,
    ...services.map(
      (s) => `- ${site.url}/${servicesIndex.slug}/${s.slug} — ${s.navLabel}: ${s.metaDescription}`,
    ),
    `- ${site.url}/${privacy.slug} — ${privacy.title}`,
    "",
    "## Notlar",
    "- Sitede iletişim formu yoktur; tüm dönüşüm WhatsApp üzerinden yürür.",
    "- Bu dosyadaki fiyatlar sitedeki fiyatlarla aynı kaynaktan üretilir.",
  );

  return new Response(body + "\n", {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
