import React from "react";

export interface GlossProps {
  children: React.ReactNode;
  definition: React.ReactNode;
  term?: string;
}

// Under the term, shifted back into the viewport; above it when the space
// below is too short and the space above is larger.
function glossPlace(button: HTMLElement, bubble: HTMLElement) {
  const gap = parseFloat(getComputedStyle(button).getPropertyValue("--ll-s-1")) || 0;
  const view = document.documentElement;
  const anchor = button.getBoundingClientRect();
  const { width, height } = bubble.getBoundingClientRect();
  const left = Math.max(gap, Math.min(anchor.left, view.clientWidth - gap - width));
  const below = view.clientHeight - anchor.bottom;
  const above = height + 2 * gap > below && anchor.top > below;
  bubble.style.setProperty("--gloss-left", `${left}px`);
  bubble.style.setProperty(
    "--gloss-top",
    `${above ? Math.max(gap, anchor.top - gap - height) : anchor.bottom + gap}px`,
  );
  bubble.dataset.side = above ? "above" : "below";
}

export function Gloss({ children, definition, term }: GlossProps) {
  const bubbleId = React.useId();
  const rootRef = React.useRef<HTMLSpanElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const bubbleRef = React.useRef<HTMLSpanElement>(null);
  // "hover" leaves with the mouse; "pinned" stays until it is dismissed.
  const [shown, setShown] = React.useState<"no" | "hover" | "pinned">("no");
  const open = shown !== "no";

  React.useEffect(() => {
    const root = rootRef.current;
    const button = buttonRef.current;
    const bubble = bubbleRef.current;
    if (!open || !root || !button || !bubble) return;
    const place = () => glossPlace(button, bubble);
    // The default is prevented so Escape closes the bubble and not the dialog
    // around it.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      if (document.activeElement === bubble) button.focus();
      setShown("no");
    };
    const onPointerDown = (e: Event) => {
      if (!root.contains(e.target as Node)) setShown("no");
    };
    // The top layer: no ancestor can clip the bubble. Without it, the fixed
    // position does the same in most pages.
    bubble.togglePopover?.(true);
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      if (bubble.isConnected) bubble.togglePopover?.(false);
      delete bubble.dataset.side;
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, [open]);

  return (
    <span
      ref={rootRef}
      className="ll-gloss"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setShown((s) => (s === "no" ? "hover" : s));
      }}
      onPointerLeave={() => setShown((s) => (s === "hover" ? "no" : s))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setShown("no");
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="ll-gloss-term"
        aria-expanded={open}
        aria-controls={bubbleId}
        onClick={() => setShown((s) => (s === "pinned" ? "no" : "pinned"))}
      >
        {children}
      </button>
      <span
        ref={bubbleRef}
        id={bubbleId}
        className="ll-gloss-bubble"
        popover="manual"
        hidden={!open}
        tabIndex={-1}
      >
        {term ? <span className="ll-gloss-heading">{term}</span> : null}
        <span className="ll-gloss-definition">{definition}</span>
      </span>
    </span>
  );
}
