import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  label?: string;
}

export function Breadcrumb({ items, label = "Breadcrumb" }: BreadcrumbProps) {
  return (
    <nav className="ll-breadcrumb" aria-label={label}>
      <ol className="ll-breadcrumb-list">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="ll-breadcrumb-item">
              {isLast ? (
                <span className="ll-breadcrumb-current" aria-current="page">
                  {item.label}
                </span>
              ) : item.href !== undefined ? (
                <a className="ll-breadcrumb-link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span className="ll-breadcrumb-text">{item.label}</span>
              )}
              {!isLast && <Icon name="chevron-right" size="sm" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
