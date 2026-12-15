import React from "react";

export interface LetterNavItem {
  label: string;
  href?: string;
}

export interface LetterNavProps {
  items: LetterNavItem[];
  label?: string;
}

export function LetterNav({ items, label = "Jump to a letter" }: LetterNavProps) {
  return (
    <nav className="ll-letter-nav" aria-label={label}>
      <ul className="ll-letter-nav-list">
        {items.map((item) => (
          <li key={item.label} className="ll-letter-nav-item">
            {item.href !== undefined ? (
              <a
                className="ll-letter-nav-link"
                href={item.href}
                aria-label={`Jump to ${item.label}`}
              >
                {item.label}
              </a>
            ) : (
              <span className="ll-letter-nav-empty">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
