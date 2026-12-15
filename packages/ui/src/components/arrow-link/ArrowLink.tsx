import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  direction?: "forward" | "back";
  external?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export function ArrowLink({
  href,
  children,
  direction = "forward",
  external = false,
  onClick,
}: ArrowLinkProps) {
  const isBack = direction === "back" && !external;
  return (
    <a
      className="ll-arrow-link"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      {isBack && <Icon name="arrow-left" size="sm" />}
      <span className="ll-arrow-link-text">{children}</span>
      {!isBack && <Icon name={external ? "external" : "arrow-right"} size="sm" />}
      {external && <span className="ll-arrow-link-hint"> (opens in a new tab)</span>}
    </a>
  );
}
