import { closing, contact, waMessages } from "@/lib/content";
import { IconMail, IconWhatsApp } from "./Icons";
import WhatsAppCTA, { whatsappHref } from "./WhatsAppCTA";
import { PitchMotif } from "./Decor";

export default function Closing() {
  return (
    <section
      id={closing.id}
      aria-labelledby="kapanis-baslik"
      className="on-dark section relative overflow-hidden bg-green-900 text-cream"
    >
      <PitchMotif className="pointer-events-none absolute left-1/2 top-1/2 w-[860px] -translate-x-1/2 -translate-y-1/2 text-cream/[0.05]" />
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-[46ch] text-center">
          <h2
            id="kapanis-baslik"
            className="text-[2rem] leading-[1.12] text-cream sm:text-[2.6rem] lg:text-[3rem]"
          >
            {closing.title}
          </h2>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-cream/72">
            {closing.sub}
          </p>
          <div className="mt-9 flex justify-center">
            <WhatsAppCTA
              message={waMessages.closing}
              variant="solid"
              size="lg"
              className="w-full sm:w-auto"
            >
              {closing.cta}
            </WhatsAppCTA>
          </div>
        </div>

        <address className="reveal mx-auto mt-14 flex max-w-[640px] flex-col items-center gap-5 rounded-2xl border border-white/12 bg-white/[0.04] p-6 text-center not-italic sm:p-7">
          <div>
            <p className="font-display text-[1.1rem] font-extrabold text-cream">
              {contact.personName}
            </p>
            <p className="mt-1 text-[0.88rem] text-green-400">{contact.personRole}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-center gap-2.5 text-[0.98rem] font-medium text-cream/85 transition-colors hover:text-green-400"
            >
              <IconMail size={19} />
              {contact.email}
            </a>
            <a
              href={whatsappHref(waMessages.closing)}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2.5 text-[0.98rem] font-medium text-cream/85 transition-colors hover:text-green-400"
            >
              <IconWhatsApp size={19} />
              {contact.whatsappLabel}
            </a>
          </div>
        </address>
      </div>
    </section>
  );
}
