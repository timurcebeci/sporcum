import { problem } from "@/lib/content";
import { Icon, type IconName } from "./Icons";
import { SectionHeading, revealDelay } from "./Section";

export default function Problem() {
  return (
    <section
      id={problem.id}
      aria-labelledby="sorun-baslik"
      className="section bg-cream"
    >
      <div className="container-x">
        <SectionHeading id="sorun-baslik" title={problem.title} sub={problem.sub} />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {problem.items.map((item, i) => (
            <li
              key={item.title}
              className="reveal rounded-2xl border border-line bg-paper p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-7"
              style={revealDelay(i)}
            >
              <span className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-700">
                <span
                  aria-hidden="true"
                  className="absolute inset-[-5px] rounded-full border border-green-400/45"
                />
                <Icon name={item.icon as IconName} size={26} strokeWidth={1.5} />
              </span>
              <h3 className="text-[1.08rem] font-bold leading-snug text-text">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-strong">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
