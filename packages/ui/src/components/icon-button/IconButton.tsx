import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface IconButtonProps {
  icon: React.ComponentProps<typeof Icon>["name"];
  label: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent) => void;
  expanded?: boolean;
}

export function IconButton({
  icon,
  label,
  href,
  type = "button",
  onClick,
  expanded,
}: IconButtonProps) {
  if (href !== undefined) {
    return (
      <a className="ll-icon-button" href={href} aria-label={label} onClick={onClick}>
        <Icon name={icon} />
      </a>
    );
  }
  return (
    <button
      className="ll-icon-button"
      type={type}
      aria-label={label}
      aria-expanded={expanded}
      onClick={onClick}
    >
      <Icon name={icon} />
    </button>
  );
}
