import React from "react";

export interface DescriptionListProps {
  items: { term: React.ReactNode; description: React.ReactNode }[];
  variant?: "spec" | "glossary";
}

export function DescriptionList({ items, variant = "spec" }: DescriptionListProps) {
  return (
    <dl className={`ll-description-list ll-description-list--${variant}`}>
      {items.map((item, i) => (
        <div key={i} className="ll-description-list-row">
          <dt className="ll-description-list-term">{item.term}</dt>
          <dd className="ll-description-list-text">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
