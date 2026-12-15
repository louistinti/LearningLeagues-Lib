import React from "react";
import { Eyebrow } from "../eyebrow/Eyebrow.tsx";
import { IconButton } from "../icon-button/IconButton.tsx";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  placement?: "center" | "side";
  size?: "md" | "lg";
  closeLabel?: string;
  eyebrow?: string;
}

export function Dialog({ open, ...props }: DialogProps) {
  return open ? <DialogWindow {...props} /> : null;
}

// The backdrop belongs to the <dialog> element, so only the pointer's
// position tells it from the frame.
function dialogBackdropHit(e: React.MouseEvent<HTMLDialogElement>): boolean {
  if (e.target !== e.currentTarget) return false;
  const box = e.currentTarget.getBoundingClientRect();
  return (
    e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom
  );
}

function DialogWindow({
  onClose,
  title,
  children,
  footer,
  placement = "center",
  size = "md",
  closeLabel = "Close",
  eyebrow,
}: Omit<DialogProps, "open">) {
  const titleId = React.useId();
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const pressedBackdrop = React.useRef(false);
  const [scrolls, setScrolls] = React.useState(false);
  // Read while rendering: an autoFocus child takes the focus before any effect
  // runs, and the opener would be lost.
  const [opener] = React.useState(() =>
    typeof document === "undefined" ? null : (document.activeElement as HTMLElement | null),
  );

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.showModal === "function" && !dialog.matches(":modal")) {
      const inside = dialog.contains(document.activeElement) ? document.activeElement : null;
      if (window.innerWidth > document.documentElement.clientWidth) dialog.dataset.gutter = "";
      dialog.removeAttribute("open");
      dialog.showModal();
      (inside as HTMLElement | null)?.focus();
    }
    // Never dialog.close() here: StrictMode runs this cleanup on a dialog that
    // stays open, and the close event would call onClose.
    return () => {
      if (opener?.isConnected) opener.focus();
    };
  }, [opener]);

  // A scrolling body must be reachable by keyboard; one that fits must not add
  // a tab stop.
  React.useEffect(() => {
    const body = bodyRef.current;
    if (!body || typeof ResizeObserver === "undefined") return;
    const measure = () => setScrolls(body.scrollHeight > body.clientHeight);
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    for (const child of Array.from(body.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [children]);

  return (
    <dialog
      ref={dialogRef}
      open
      className={`ll-dialog ll-dialog--${placement}${size === "lg" ? " ll-dialog--lg" : ""}`}
      aria-labelledby={titleId}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}
      onClose={(e) => {
        const dialog = e.currentTarget;
        if (e.target !== dialog) return;
        onClose();
        // The browser may close it by itself (Escape pressed again). When the
        // parent keeps it open, it has to come back.
        setTimeout(() => {
          if (dialog.isConnected && !dialog.open) dialog.showModal();
        });
      }}
      onMouseDown={(e) => {
        pressedBackdrop.current = dialogBackdropHit(e);
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && dialogBackdropHit(e)) onClose();
        pressedBackdrop.current = false;
      }}
    >
      <div className="ll-dialog-head">
        <div className="ll-dialog-heading">
          {eyebrow ? (
            <div className="ll-dialog-eyebrow">
              <Eyebrow tone="accent">{eyebrow}</Eyebrow>
            </div>
          ) : null}
          <h2 className="ll-dialog-title" id={titleId}>
            {title}
          </h2>
        </div>
        <IconButton icon="close" label={closeLabel} onClick={() => onClose()} />
      </div>
      <div
        ref={bodyRef}
        className="ll-dialog-body"
        tabIndex={scrolls ? 0 : undefined}
        role={scrolls ? "group" : undefined}
        aria-labelledby={scrolls ? titleId : undefined}
      >
        <div className="ll-dialog-content">{children}</div>
      </div>
      {footer ? <div className="ll-dialog-footer">{footer}</div> : null}
    </dialog>
  );
}
