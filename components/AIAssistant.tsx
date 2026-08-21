import { ai, waMessages } from "@/lib/content";
import { Icon, type IconName } from "./Icons";
import { SectionHeading, revealDelay } from "./Section";
import { PitchMotif } from "./Decor";
import WhatsAppCTA from "./WhatsAppCTA";

export default function AIAssistant() {
  return (
    <section
      id={ai.id}
      aria-labelledby="ai-baslik"
      className="on-dark section relative overflow-hidden bg-green-900 text-cream"
    >
      <PitchMotif className="pointer-events-none absolute -left-32 top-1/3 hidden w-[560px] text-cream/[0.05] lg:block" />
      <div className="container-x relative">
        <SectionHeading
          id="ai-baslik"
          eyebrow={ai.eyebrow}
          title={ai.title}
          sub={ai.sub}
          dark
        />

        <div className="mt-12 flex flex-col gap-10">
          <ul className="grid gap-4 sm:grid-cols-3 lg:gap-5">
            {ai.channels.map((c, i) => (
              <li
                key={c.title}
                className="reveal rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-green-400/50"
                style={revealDelay(i)}
              >
                <span className="mb-4 inline-flex text-green-400">
                  <Icon name={c.icon as IconName} size={26} strokeWidth={1.5} />
                </span>
                <h3 className="text-[1.02rem] font-bold text-cream">{c.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-cream/68">
                  {c.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="reveal lg:flex lg:items-end lg:gap-10" style={revealDelay(3)}>
            <div className="w-full rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 lg:max-w-[620px]">
              <div className="flex flex-col gap-4">
                <div className="max-w-[86%]">
                  <p className="mb-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-cream/60">
                    {ai.conversation.parentLabel}
                  </p>
                  <p className="rounded-2xl rounded-tl-md bg-white/10 px-4 py-3 text-[0.94rem] leading-relaxed text-cream">
                    {ai.conversation.parent}
                  </p>
                </div>
                <div className="max-w-[92%] self-end text-right">
                  <p className="mb-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-green-400">
                    {ai.conversation.assistantLabel}
                  </p>
                  <p className="rounded-2xl rounded-tr-md bg-green-400 px-4 py-3 text-left text-[0.94rem] leading-relaxed text-green-900">
                    {ai.conversation.assistant}
                  </p>
                </div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-[0.8rem] leading-relaxed text-cream/60">
                {ai.conversation.note}
              </p>
            </div>

            <WhatsAppCTA
              message={waMessages.assistant}
              variant="outline"
              size="md"
              className="mt-6 w-full shrink-0 sm:w-auto lg:mt-0 lg:mb-1"
            >
              Asistanı WhatsApp'tan sorun
            </WhatsAppCTA>
          </div>
        </div>
      </div>
    </section>
  );
}
