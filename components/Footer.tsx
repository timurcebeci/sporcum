import Logo, { LogoMark } from "./Logo";
import { company, contact, footer, nav, privacy, site, waMessages } from "@/lib/content";
import { services, servicesIndex } from "@/lib/services";
import WhatsAppCTA from "./WhatsAppCTA";
import { Icon, IconMail } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-cream">
      <LogoMark
        size={340}
        className="pointer-events-none absolute -right-20 -top-24 text-green-700/[0.045]"
      />
      <div className="container-x relative py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <a
              href="#top"
              className="inline-block text-green-800"
              aria-label="Sporcum — sayfa başı"
            >
              <Logo size={32} />
            </a>
            <p className="mt-4 max-w-[38ch] text-[0.92rem] leading-relaxed text-muted-strong">
              {footer.tagline}
            </p>
          </div>

          <nav aria-label="Hizmetler">
            <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-green-700">
              {footer.servicesTitle}
            </h2>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`/${servicesIndex.slug}/${s.slug}`}
                    className="link-underline text-[0.94rem] text-text/80 transition-colors hover:text-green-800"
                  >
                    {s.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Alt menü">
            <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-green-700">
              {footer.linksTitle}
            </h2>
            <ul className="flex flex-col gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-[0.94rem] text-text/80 transition-colors hover:text-green-800"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-green-700">
              {footer.contactTitle}
            </h2>
            <div className="flex flex-col items-start gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="link-underline inline-flex items-center gap-2 text-[0.94rem] text-text/80 transition-colors hover:text-green-800"
              >
                <IconMail size={17} />
                {contact.email}
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener"
                className="link-underline inline-flex items-center gap-2 text-[0.94rem] text-text/80 transition-colors hover:text-green-800"
              >
                <Icon name="instagram" size={17} />
                @{contact.instagramHandle}
              </a>
              <WhatsAppCTA message={waMessages.header} variant="dark" size="sm" className="mt-1">
                WhatsApp'tan yazın
              </WhatsAppCTA>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <h2 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-green-700">
            {footer.companyTitle}
          </h2>
          <address className="flex flex-col gap-1.5 not-italic text-[0.88rem] leading-relaxed text-muted-strong">
            <span className="font-semibold text-text/85">{company.legalName}</span>
            <span>
              {company.taxNumberLabel}: {company.taxNumber} · {company.taxOffice}
            </span>
            <span>{company.addressLine}</span>
          </address>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.86rem] text-muted-strong">{footer.copyright}</p>
          <div className="flex items-center gap-4">
            <a
              href={`/${privacy.slug}`}
              className="link-underline text-[0.86rem] text-text/80 transition-colors hover:text-green-800"
            >
              {footer.privacyLabel}
            </a>
            <span aria-hidden="true" className="text-line">·</span>
            <span className="text-[0.86rem] text-muted-strong">{site.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
