import React from "react";
import { Icon } from "../icon/Icon.tsx";
import { IconButton } from "../icon-button/IconButton.tsx";

export interface NoticeProps {
  tone?: "info" | "success" | "warn" | "danger";
  title?: React.ReactNode;
  children?: React.ReactNode;
  action?: React.ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  live?: "polite" | "assertive" | "off";
}

const NOTICE_TONES = {
  info: { icon: "info", word: "" },
  success: { icon: "check", word: "Success: " },
  warn: { icon: "alert", word: "Warning: " },
  danger: { icon: "alert", word: "Error: " },
} as const;

export function Notice({
  tone = "info",
  title,
  children,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  live = tone === "danger" ? "assertive" : "polite",
}: NoticeProps) {
  const { icon, word } = NOTICE_TONES[tone];
  return (
    <div
      className={`ll-notice ll-notice--${tone}`}
      role={live === "off" ? undefined : live === "assertive" ? "alert" : "status"}
    >
      <span className="ll-notice-icon">
        <Icon name={icon} />
      </span>
      <div className="ll-notice-text">
        {word && <span className="ll-notice-word">{word}</span>}
        {title && <p className="ll-notice-title">{title}</p>}
        {children && <div className="ll-notice-body">{children}</div>}
      </div>
      {action && <div className="ll-notice-action">{action}</div>}
      {onDismiss && <IconButton icon="close" label={dismissLabel} onClick={() => onDismiss()} />}
    </div>
  );
}
