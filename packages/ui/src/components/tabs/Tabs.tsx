import React from "react";
import { Eyebrow } from "../eyebrow/Eyebrow.tsx";

export interface TabsItem {
  id: string;
  label: React.ReactNode;
  tag?: string;
  panel: React.ReactNode;
}

export interface TabsProps {
  items: TabsItem[];
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
}

export function Tabs({ items, label, value, defaultValue, onChange }: TabsProps) {
  const uid = React.useId();
  const listRef = React.useRef<HTMLDivElement>(null);
  const [internal, setInternal] = React.useState(defaultValue);
  const wanted = value ?? internal;
  // An unknown or missing id falls back to the first tab, so the strip always
  // has one tab in the tab order.
  const selected = Math.max(
    0,
    items.findIndex((item) => item.id === wanted),
  );

  const select = (index: number) => {
    if (index === selected) return;
    setInternal(items[index].id);
    onChange?.(items[index].id);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Alt + Left is the browser's Back.
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const tabs = Array.from(listRef.current?.children ?? []) as HTMLElement[];
    // The strip stacks when it is narrow: there, Up and Down follow what the eye sees.
    const isStacked = tabs.length > 1 && tabs[1].offsetTop > tabs[0].offsetTop;
    const count = items.length;
    let next: number;
    if (e.key === "ArrowRight" || (isStacked && e.key === "ArrowDown"))
      next = (selected + 1) % count;
    else if (e.key === "ArrowLeft" || (isStacked && e.key === "ArrowUp"))
      next = (selected - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;
    e.preventDefault();
    select(next);
    tabs[next]?.focus();
  };

  return (
    <div className="ll-tabs">
      <div className="ll-tabs-strip">
        <div
          ref={listRef}
          className="ll-tabs-list"
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className="ll-tabs-tab"
              id={`${uid}-tab-${i}`}
              aria-controls={`${uid}-panel-${i}`}
              aria-selected={i === selected}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => select(i)}
            >
              {item.tag !== undefined && (
                <Eyebrow tone={i === selected ? "accent" : "dim"}>{item.tag}</Eyebrow>
              )}
              <span className="ll-tabs-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      {items.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          className="ll-tabs-panel"
          id={`${uid}-panel-${i}`}
          aria-labelledby={`${uid}-tab-${i}`}
          tabIndex={0}
          hidden={i !== selected}
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
