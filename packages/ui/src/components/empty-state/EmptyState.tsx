import React from "react";
import { Eyebrow } from "../eyebrow/Eyebrow.tsx";

export interface EmptyStateProps {
  title: React.ReactNode;
  headingLevel?: 2 | 3 | 4;
  eyebrow?: string;
  children?: React.ReactNode;
  art?: React.ReactNode;
  action?: React.ReactNode;
}

const EMPTY_STATE_ART = (
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="0.8" focusable="false">
    <path d="M60 10l42 22v50l-42 26-42-26V32z" opacity="0.7" />
    <path d="M60 28l26 14v30L60 86 34 72V42z" opacity="0.5" />
    <path d="M60 50l12 10-12 10-12-10z" opacity="0.8" />
    <path d="M20 60h80" opacity="0.25" strokeDasharray="3 4" />
  </svg>
);

export function EmptyState({
  title,
  headingLevel = 3,
  eyebrow,
  children,
  art = EMPTY_STATE_ART,
  action,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <div className="ll-empty-state">
      <div className="ll-empty-state-layout">
        <div className="ll-empty-state-art" aria-hidden="true">
          {art}
        </div>
        <div className="ll-empty-state-text">
          {eyebrow ? <Eyebrow tone="accent">{eyebrow}</Eyebrow> : null}
          <Heading className="ll-empty-state-title">{title}</Heading>
          {children ? <div className="ll-empty-state-body">{children}</div> : null}
          {action ? <div className="ll-empty-state-action">{action}</div> : null}
        </div>
      </div>
    </div>
  );
}
