import React from "react";

export interface TocItem {
  id: string;
  label: React.ReactNode;
  num?: string;
}

export interface TocProps {
  items: TocItem[];
  label?: string;
  activeId?: string;
  offset?: number;
}

// Pixels between the sticky header and the heading after a jump.
const TOC_GAP = 16;
// A section becomes the current one a little before its top reaches the header.
const TOC_LEAD = 40;

const tocOffset = (offset?: number): number => {
  if (offset !== undefined) return offset;
  const root = window.getComputedStyle(document.documentElement);
  return (parseFloat(root.getPropertyValue("--ll-nav-h")) || 0) + TOC_GAP;
};

const tocCurrentId = (ids: string[], offset: number): string | undefined => {
  const sections = ids.flatMap((id) => document.getElementById(id) ?? []);
  if (sections.length === 0) return undefined;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= offset + TOC_LEAD) index = i;
  });
  // At the end of the page the last sections cannot reach the header: the one
  // in the address wins, otherwise the last.
  const page = document.documentElement;
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
    const target = sections.findIndex((section) =>
      [`#${section.id}`, `#${encodeURIComponent(section.id)}`].includes(window.location.hash),
    );
    index = target > index ? target : sections.length - 1;
  }
  return sections[index].id;
};

export function Toc({ items, label = "Contents", activeId, offset }: TocProps) {
  const [spied, setSpied] = React.useState<string>();
  const isSpying = activeId === undefined;
  const ids = items.map((item) => item.id);
  const idsKey = JSON.stringify(ids);

  React.useEffect(() => {
    if (!isSpying) return;
    const update = () => setSpied(tocCurrentId(ids, tocOffset(offset)));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [isSpying, idsKey, offset]);

  // Runs before the browser follows the link, which then does the scroll, the
  // address, the focus and the history itself.
  const clearHeader = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.style.scrollMarginTop = `${tocOffset(offset)}px`;
  };

  const current = activeId ?? spied;
  return (
    <nav className="ll-toc" aria-label={label}>
      <p className="ll-toc-title">{label}</p>
      <ol className="ll-toc-list">
        {items.map((item) => (
          <li key={item.id} className="ll-toc-item">
            <a
              className="ll-toc-link"
              href={`#${item.id}`}
              aria-current={item.id === current ? "location" : undefined}
              onClick={() => clearHeader(item.id)}
            >
              {item.num !== undefined && <span className="ll-toc-num">{item.num}</span>}
              <span className="ll-toc-text">{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
