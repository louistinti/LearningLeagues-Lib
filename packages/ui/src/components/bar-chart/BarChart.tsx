import React from "react";

export interface BarChartProps {
  label: string;
  data: { label: string; value: number }[];
  max?: number;
  format?: (n: number) => string;
  unit?: string;
}

const BAR_CHART_STEPS = [1, 2, 2.5, 5, 10];

// A fixed locale: the server and the browser must print the same text.
function barChartFormat(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// Gridline values from 0 to the top. A given max is cut in four; otherwise the
// top is the first round multiple that holds the highest value.
function barChartTicks(values: number[], max?: number): number[] {
  let top = 1;
  let parts = 1;
  if (max !== undefined && Number.isFinite(max) && max > 0) {
    top = max;
    parts = 4;
  } else {
    const peak = Math.max(0, ...values.filter(Number.isFinite));
    if (peak > 0) {
      const power = 10 ** Math.floor(Math.log10(peak / 4));
      const step = power * (BAR_CHART_STEPS.find((s) => s * power >= peak / 4) ?? 10);
      parts = Math.max(1, Math.ceil(peak / step - 1e-9));
      top = step * parts;
    }
  }
  return Array.from({ length: parts + 1 }, (_, i) =>
    // Without the rounding a custom format prints 0.6000000000000001.
    Number(((top * i) / parts).toPrecision(12)),
  );
}

export function BarChart({ label, data, max, format = barChartFormat, unit }: BarChartProps) {
  if (data.length === 0)
    return (
      <p className="ll-bar-chart ll-bar-chart-empty">
        <span className="ll-bar-chart-read">{label}: </span>
        No data
      </p>
    );

  const ticks = barChartTicks(
    data.map((d) => d.value),
    max,
  );
  const top = ticks[ticks.length - 1];
  const percent = (n: number) =>
    Number.isFinite(n) ? Math.round((Math.min(Math.max(n, 0), top) / top) * 10000) / 100 : 0;

  return (
    <div className="ll-bar-chart">
      {/* The list is the chart for screen readers, the drawing is for the eye. */}
      <ul className="ll-bar-chart-read" role="list" aria-label={label}>
        {data.map((d, i) => (
          <li key={i}>{`${d.label}: ${format(d.value)}${unit ? ` ${unit}` : ""}`}</li>
        ))}
      </ul>
      <div className="ll-bar-chart-drawing" aria-hidden="true">
        {unit && <span className="ll-bar-chart-unit">{unit}</span>}
        <div className="ll-bar-chart-axis">
          {[...ticks].reverse().map((t) => (
            <span key={t} className="ll-bar-chart-tick">
              {format(t)}
            </span>
          ))}
        </div>
        <div className="ll-bar-chart-plot">
          <svg className="ll-bar-chart-grid" focusable="false">
            {ticks.map((t, i) => (
              <line
                key={t}
                className={i === 0 ? "ll-bar-chart-base" : "ll-bar-chart-line"}
                x1="0"
                x2="100%"
                y1={`${100 - percent(t)}%`}
                y2={`${100 - percent(t)}%`}
              />
            ))}
          </svg>
          {data.map((d, i) => {
            const height = percent(d.value);
            return (
              <div key={i} className="ll-bar-chart-column">
                <svg className="ll-bar-chart-bar" focusable="false">
                  <rect
                    className="ll-bar-chart-fill"
                    y={`${100 - height}%`}
                    width="100%"
                    height={`${height}%`}
                  />
                  <text
                    className="ll-bar-chart-value"
                    x="50%"
                    y={`${100 - height}%`}
                    dy="-6"
                    textAnchor="middle"
                  >
                    {format(d.value)}
                  </text>
                </svg>
              </div>
            );
          })}
        </div>
        <div className="ll-bar-chart-labels">
          {data.map((d, i) => (
            <span key={i} className="ll-bar-chart-label">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
