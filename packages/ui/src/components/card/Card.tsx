import React from "react";
import { Eyebrow } from "../eyebrow/Eyebrow.tsx";

interface CardBaseProps {
  children?: React.ReactNode;
  headingLevel?: 2 | 3 | 4;
  eyebrow?: string;
  meta?: React.ReactNode;
  media?: React.ReactNode;
  footer?: React.ReactNode;
  corners?: "none" | "pair" | "all";
  rail?: boolean;
  current?: boolean;
  align?: "start" | "center";
  external?: boolean;
}

// A clickable card needs a title: the title is the link, so it is the name.
export type CardProps = CardBaseProps &
  (
    | { title: React.ReactNode; href?: string; onClick?: (e: React.MouseEvent) => void }
    | { title?: React.ReactNode; href?: undefined; onClick?: undefined }
  );

export function Card({
  children,
  title,
  headingLevel = 3,
  eyebrow,
  meta,
  media,
  footer,
  corners = "none",
  rail = false,
  href,
  onClick,
  current = false,
  align = "start",
  external = false,
}: CardProps) {
  const action = Boolean(title) && (href !== undefined || onClick !== undefined);
  const Root = title ? "article" : "div";
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const className = [
    "ll-card",
    `ll-card--corners-${corners}`,
    rail && "ll-card--rail",
    action && "ll-card--action",
    current && "ll-card--current",
    align === "center" && "ll-card--center",
  ]
    .filter(Boolean)
    .join(" ");

  let heading = title;
  if (action) {
    heading =
      href !== undefined ? (
        <a
          className="ll-card-link"
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-current={current ? "page" : undefined}
          onClick={onClick}
        >
          {title}
          {external && <span className="ll-card-hint"> (opens in a new tab)</span>}
        </a>
      ) : (
        <button
          className="ll-card-link"
          type="button"
          aria-current={current ? "true" : undefined}
          onClick={onClick}
        >
          {title}
        </button>
      );
  }

  return (
    <Root className={className} aria-current={current && !action ? "true" : undefined}>
      {media ? <div className="ll-card-media">{media}</div> : null}
      <div className="ll-card-content">
        {eyebrow || title || meta ? (
          <div className="ll-card-head">
            {eyebrow ? (
              <div className="ll-card-eyebrow">
                <Eyebrow tone="accent">{eyebrow}</Eyebrow>
              </div>
            ) : null}
            {title ? <Heading className="ll-card-title">{heading}</Heading> : null}
            {meta ? <div className="ll-card-meta">{meta}</div> : null}
          </div>
        ) : null}
        {children ? <div className="ll-card-body">{children}</div> : null}
        {footer ? <div className="ll-card-footer">{footer}</div> : null}
      </div>
    </Root>
  );
}
