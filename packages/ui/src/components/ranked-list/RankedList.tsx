import React from "react";

export interface RankedListItem {
  id: string;
  label: React.ReactNode;
  value: number;
  valueText: string;
  icon?: React.ReactNode;
}

export interface RankedListProps {
  label: string;
  items: RankedListItem[];
  max: number;
  highlightFirst?: boolean;
}

function rankedListPercent(value: number, max: number): number {
  if (!(max > 0) || !Number.isFinite(value)) return 0;
  return (Math.min(Math.max(value, 0), max) * 100) / max;
}

// role="list": Safari drops the list semantics of an ol without markers.
export function RankedList({ label, items, max, highlightFirst = true }: RankedListProps) {
  const hasIcons = items.some((item) => Boolean(item.icon));
  return (
    <div className="ll-ranked-list">
      <ol
        className={`ll-ranked-list-rows${hasIcons ? " ll-ranked-list-rows--icons" : ""}`}
        role="list"
        aria-label={label}
      >
        {items.map((item, i) => {
          const first = highlightFirst && i === 0;
          return (
            <li
              key={item.id}
              className={`ll-ranked-list-item${first ? " ll-ranked-list-item--first" : ""}`}
            >
              <span className="ll-ranked-list-position">{String(i + 1).padStart(2, "0")}</span>{" "}
              {hasIcons && (
                <span className="ll-ranked-list-icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className="ll-ranked-list-label">{item.label}</span>{" "}
              <svg className="ll-ranked-list-bar" aria-hidden="true" focusable="false">
                <rect
                  className="ll-ranked-list-fill"
                  width={`${rankedListPercent(item.value, max)}%`}
                  height="100%"
                />
              </svg>
              <span className="ll-ranked-list-value">{item.valueText}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
