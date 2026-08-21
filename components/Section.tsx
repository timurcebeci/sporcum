import type { ReactNode } from "react";

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] ${
        dark ? "text-green-400" : "text-green-700"
      }`}
    >
      {children}
    </p>
  );
}

type HeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  sub?: string;
  dark?: boolean;
  center?: boolean;
};

export function SectionHeading({ id, eyebrow, title, sub, dark, center }: HeadingProps) {
  return (
    <div className={`reveal max-w-[62ch] ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={`text-[1.65rem] leading-[1.16] sm:text-[2.05rem] lg:text-[2.3rem] ${
          dark ? "text-cream" : "text-text"
        }`}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-4 text-[1rem] leading-relaxed ${
            dark ? "text-cream/72" : "text-muted-strong"
          }`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

/** Kartlara sırayla gecikme vererek beliriş etkisini kademelendirir. */
export function revealDelay(index: number, step = 70, max = 280) {
  return { ["--reveal-delay" as string]: `${Math.min(index * step, max)}ms` };
}
