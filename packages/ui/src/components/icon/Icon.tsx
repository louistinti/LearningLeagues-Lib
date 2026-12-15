import React from "react";

export type IconName =
  | "alert"
  | "arrow-left"
  | "arrow-right"
  | "check"
  | "chevron-down"
  | "chevron-right"
  | "close"
  | "compass"
  | "crown"
  | "dot"
  | "external"
  | "eye"
  | "globe"
  | "hex"
  | "info"
  | "menu"
  | "minus"
  | "play"
  | "plus"
  | "search"
  | "shield"
  | "spark"
  | "sword"
  | "ward";

export interface IconProps {
  name: IconName;
  size?: "sm" | "md" | "lg";
  label?: string;
}

// One 24-unit grid, one stroke. Filled marks set their own fill.
const ICON_PATHS: Record<IconName, React.ReactNode> = {
  alert: <path d="M12 3l10 18H2zM12 10v5M12 17v2" />,
  "arrow-left": <path d="M20 12H4M10 6l-6 6 6 6" />,
  "arrow-right": <path d="M4 12h16M14 6l6 6-6 6" />,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  "chevron-down": <path d="M5 9l7 7 7-7" />,
  "chevron-right": <path d="M9 5l7 7-7 7" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 5l2 7-2 7-2-7z" fill="currentColor" stroke="none" />
    </>
  ),
  crown: <path d="M2 8l5 6 5-8 5 8 5-6-2 12H4z" />,
  dot: (
    <>
      <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />,
  eye: (
    <>
      <path d="M2 12c3-6 7-8 10-8s7 2 10 8c-3 6-7 8-10 8s-7-2-10-8z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  hex: <path d="M12 2l9 5v10l-9 5-9-5V7z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7v2" />
    </>
  ),
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  minus: <path d="M4 12h16" />,
  play: <path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none" />,
  plus: <path d="M12 4v16M4 12h16" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16 16l5 5" />
    </>
  ),
  shield: <path d="M12 2l8 3v7c0 5-4 9-8 10-4-1-8-5-8-10V5z" />,
  spark: <path d="M12 2l1.5 8.5L22 12l-8.5 1.5L12 22l-1.5-8.5L2 12l8.5-1.5z" />,
  sword: <path d="M14 4h6v6L8 22H4v-4z" />,
  ward: (
    <>
      <path d="M12 2l8 6v8l-8 6-8-6V8z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
};

export function Icon({ name, size = "md", label }: IconProps) {
  return (
    <svg
      className={`ll-icon ll-icon--${size}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
