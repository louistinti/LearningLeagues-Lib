import React from "react";

export interface StatProps {
  label: string;
  value: React.ReactNode;
  unit?: string;
  note?: React.ReactNode;
  trend?: "up" | "down";
  size?: "md" | "lg";
}

// The label comes first in the source at both sizes, so it is read before the
// number; lg only moves it under the number with CSS order.
export function Stat({ label, value, unit, note, trend, size = "md" }: StatProps) {
  const hasNote = note !== undefined && note !== null && note !== false && note !== "";
  return (
    <div className={`ll-stat ll-stat--${size}`}>
      <div className="ll-stat-label">{label}</div>
      <div className="ll-stat-value">
        <span className="ll-stat-number">{value}</span>
        {unit && (
          <>
            {" "}
            <span className="ll-stat-unit">{unit}</span>
          </>
        )}
      </div>
      {(hasNote || trend) && (
        <div className={`ll-stat-note${trend ? ` ll-stat-note--${trend}` : ""}`}>
          {trend && (
            <>
              <svg
                className="ll-stat-mark"
                viewBox="0 0 8 8"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
              >
                <path d={trend === "up" ? "M4 1l4 6H0z" : "M4 7L0 1h8z"} />
              </svg>
              <span className="ll-stat-trend">{trend} </span>
            </>
          )}
          {hasNote && <span className="ll-stat-note-text">{note}</span>}
        </div>
      )}
    </div>
  );
}
