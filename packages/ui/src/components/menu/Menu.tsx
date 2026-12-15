import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface MenuLinkItem {
  label: React.ReactNode;
  href: string;
  current?: boolean;
  hint?: string;
}

export interface MenuChoiceItem {
  label: React.ReactNode;
  value: string;
  hint?: string;
}

export interface MenuProps {
  label: string;
  trigger?: React.ReactNode;
  items: (MenuLinkItem | MenuChoiceItem)[];
  value?: string;
  onSelect?: (value: string) => void;
  align?: "start" | "end";
}

// Pixels kept free between the open list and the edge of the window.
const MENU_EDGE = 8;

export function Menu({ label, trigger, items, value, onSelect, align = "start" }: MenuProps) {
  const listId = React.useId();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  // The focused item, or -1 when the menu is closed.
  const [active, setActive] = React.useState(-1);
  const [picked, setPicked] = React.useState<string>();
  const isOpen = active >= 0;
  const chosen = value ?? picked;
  const hasCurrent = items.some((item) => "href" in item && item.current);

  React.useEffect(() => {
    if (!isOpen) return;
    const keepOnScreen = () => {
      const list = listRef.current;
      if (!list) return;
      list.style.translate = "none";
      const { left, right } = list.getBoundingClientRect();
      const overflow = document.documentElement.clientWidth - MENU_EDGE - right;
      const shift = Math.max(MENU_EDGE - left, Math.min(0, overflow));
      list.style.translate = `${shift}px`;
    };
    const closeOutside = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setActive(-1);
    };
    keepOnScreen();
    window.addEventListener("resize", keepOnScreen);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      window.removeEventListener("resize", keepOnScreen);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [isOpen]);

  React.useEffect(() => {
    if (active >= 0) (listRef.current?.children[active] as HTMLElement | undefined)?.focus();
  }, [active]);

  const open = (fallback: number) => {
    const checked = items.findIndex((item) => !("href" in item) && item.value === chosen);
    if (items.length > 0) setActive(checked >= 0 ? checked : fallback);
  };
  const close = () => {
    triggerRef.current?.focus();
    setActive(-1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const last = items.length - 1;
    if (!isOpen) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      open(e.key === "ArrowDown" ? 0 : last);
      return;
    }
    if (e.key === "Tab") {
      // No preventDefault: the browser then moves on from the trigger.
      close();
    } else if (e.key === "Escape") {
      // The menu takes this Escape; a dialog around it stays open.
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(active >= last ? 0 : active + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(active === 0 ? last : active - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(last);
    } else if (e.key === " ") {
      // A button answers Space by itself, a link does not.
      const item = e.target as HTMLElement;
      if (item.tagName !== "A") return;
      e.preventDefault();
      item.click();
    } else if (e.key.length === 1) {
      const labels = Array.from(listRef.current?.querySelectorAll(".ll-menu-label") ?? []);
      const starts = (i: number) =>
        (labels[i]?.textContent ?? "")
          .trim()
          .slice(0, 1)
          .localeCompare(e.key, undefined, { sensitivity: "base" }) === 0;
      const after = items.map((_, n) => (active + 1 + n) % items.length);
      const match = after.find(starts);
      if (match !== undefined) setActive(match);
    }
  };

  return (
    <div ref={rootRef} className="ll-menu" onKeyDown={onKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        className="ll-menu-trigger"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        aria-current={hasCurrent ? "true" : undefined}
        onClick={() => (isOpen ? close() : open(0))}
      >
        <span className="ll-menu-trigger-text">{trigger ?? label}</span>
        <Icon name="chevron-down" size="sm" />
      </button>
      {isOpen && (
        <div
          ref={listRef}
          id={listId}
          className={`ll-menu-list ll-menu-list--${align}`}
          role="menu"
          aria-label={label}
        >
          {items.map((item, i) => {
            const content = (
              <>
                {item.hint !== undefined && <span className="ll-menu-hint">{item.hint}</span>}
                <span className="ll-menu-label">{item.label}</span>
              </>
            );
            if ("href" in item)
              return (
                <a
                  key={i}
                  className="ll-menu-item"
                  role="menuitem"
                  tabIndex={-1}
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  onClick={close}
                >
                  {content}
                </a>
              );
            const isChosen = item.value === chosen;
            return (
              <button
                key={i}
                type="button"
                className="ll-menu-item"
                role="menuitemradio"
                tabIndex={-1}
                aria-checked={isChosen}
                onClick={() => {
                  setPicked(item.value);
                  onSelect?.(item.value);
                  close();
                }}
              >
                {content}
                {isChosen && <Icon name="check" size="sm" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
