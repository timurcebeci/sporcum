import { IconChevron } from "./Icons";

export type Crumb = { label: string; href?: string };

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Sayfa yolu" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.86rem] text-muted-strong">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 ? (
              <span aria-hidden="true" className="-rotate-90 text-line">
                <IconChevron size={15} />
              </span>
            ) : null}
            {c.href ? (
              <a href={c.href} className="link-underline transition-colors hover:text-green-800">
                {c.label}
              </a>
            ) : (
              <span aria-current="page" className="text-text/80">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
