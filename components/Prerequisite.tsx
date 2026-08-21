import { prerequisite } from "@/lib/content";
import { Icon } from "./Icons";
import { Eyebrow } from "./Section";

export default function Prerequisite() {
  return (
    <section
      id={prerequisite.id}
      aria-labelledby="onkosul-baslik"
      className="bg-cream pb-16 md:pb-24"
    >
      <div className="container-x">
        <div className="reveal overflow-hidden rounded-2xl border border-line bg-paper shadow-soft">
          <div className="border-l-4 border-green-400 p-6 sm:flex sm:items-start sm:gap-7 sm:p-9">
            <span
              aria-hidden="true"
              className="mb-5 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-700 sm:mb-0"
            >
              <Icon name="layers" size={27} strokeWidth={1.5} />
            </span>
            <div>
            <Eyebrow>{prerequisite.label}</Eyebrow>
            <h2
              id="onkosul-baslik"
              className="max-w-[54ch] text-[1.2rem] font-bold leading-snug text-text sm:text-[1.4rem]"
            >
              {prerequisite.lines[0]}
            </h2>
            <p className="mt-3 max-w-[62ch] text-[0.98rem] leading-relaxed text-muted-strong">
              {prerequisite.lines[1]}
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
