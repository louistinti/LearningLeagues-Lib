import React from "react";

export interface LineChartProps {
  label: string;
  data: { label: string; value: number }[];
  min?: number;
  max?: number;
  format?: (n: number) => string;
  unit?: string;
}

const LINE_CHART_STEPS = [1, 2, 2.5, 5, 10];
// Past this many points the marks touch each other and hide the line.
const LINE_CHART_MAX_MARKS = 24;
// About what fits under the plot on a 320 pixel screen.
const LINE_CHART_AXIS_CHARACTERS = 28;

// A fixed locale: the server and the browser must print the same text.
function lineChartFormat(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// Gridline values, bottom to top. A bound the caller gives is kept as is; the
// other one is the next round number around the data.
function lineChartTicks(values: number[], min?: number, max?: number): number[] {
  const lowest = Math.min(...values);
  let low = min ?? lowest;
  let high = max ?? Math.max(...values);
  if (high <= low) {
    const room = Math.abs(low) / 10 || 1;
    if (min === undefined && lowest !== 0) low -= room;
    if (max === undefined || high <= low) high = low + room * 2;
  }
  const raw = (high - low) / 3;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = power * (LINE_CHART_STEPS.find((s) => s * power >= raw) ?? 10);
  if (min === undefined) low = Math.floor(low / step + 1e-9) * step;
  if (max === undefined) high = Math.ceil(high / step - 1e-9) * step;
  const parts =
    min === undefined && max === undefined ? Math.max(1, Math.round((high - low) / step)) : 2;
  return Array.from({ length: parts + 1 }, (_, i) =>
    // Without the rounding a custom format prints 0.6000000000000001.
    Number((low + ((high - low) * i) / parts).toPrecision(12)),
  );
}

export function LineChart({
  label,
  data,
  min,
  max,
  format = lineChartFormat,
  unit,
}: LineChartProps) {
  const points = data.filter((d) => Number.isFinite(d.value));
  if (points.length === 0)
    return (
      <p className="ll-line-chart ll-line-chart-empty">
        <span className="ll-line-chart-read">{label}: </span>
        No data
      </p>
    );

  const ticks = lineChartTicks(
    points.map((p) => p.value),
    min,
    max,
  );
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const last = points.length - 1;
  const round = (n: number) => Math.round(n * 100) / 100;
  const x = (i: number) => (last === 0 ? 50 : round((i / last) * 100));
  const y = (n: number) =>
    round(100 - ((Math.min(Math.max(n, low), high) - low) / (high - low)) * 100);

  const middle = Math.floor(last / 2);
  const axis = last === 0 ? [0] : last === 1 ? [0, 1] : [0, middle, last];
  if (
    axis.length === 3 &&
    axis.reduce((n, i) => n + points[i].label.length, 0) > LINE_CHART_AXIS_CHARACTERS
  )
    axis.splice(1, 1);
  const anchor = (i: number) =>
    last === 0 || (i !== 0 && i !== last) ? "middle" : i === 0 ? "start" : "end";
  const lastText = format(points[last].value);

  return (
    <div className="ll-line-chart">
      {/* The list is the chart for screen readers, the drawing is for the eye. */}
      <ul className="ll-line-chart-read" role="list" aria-label={label}>
        {points.map((p, i) => (
          <li key={i}>{`${p.label}: ${format(p.value)}${unit ? ` ${unit}` : ""}`}</li>
        ))}
      </ul>
      <div className="ll-line-chart-drawing" aria-hidden="true">
        {unit && <span className="ll-line-chart-unit">{unit}</span>}
        <div className="ll-line-chart-axis">
          {[...ticks].reverse().map((t) => (
            <span key={t} className="ll-line-chart-tick">
              {format(t)}
            </span>
          ))}
        </div>
        <svg className="ll-line-chart-plot" focusable="false">
          {ticks.map((t) => (
            <line
              key={t}
              className="ll-line-chart-grid"
              x1="0"
              x2="100%"
              y1={`${y(t)}%`}
              y2={`${y(t)}%`}
            />
          ))}
          {last > 0 && (
            <svg
              className="ll-line-chart-frame"
              width="100%"
              height="100%"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polyline
                className="ll-line-chart-line"
                points={points.map((p, i) => `${x(i)},${y(p.value)}`).join(" ")}
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
          {points.map(
            (p, i) =>
              (i === last || points.length <= LINE_CHART_MAX_MARKS) && (
                <circle
                  key={i}
                  className={i === last ? "ll-line-chart-end" : "ll-line-chart-mark"}
                  cx={`${x(i)}%`}
                  cy={`${y(p.value)}%`}
                  r={i === last ? 3.5 : 2.5}
                />
              ),
          )}
        </svg>
        {/* The text in normal flow reserves the width of the drawn one. */}
        <div className="ll-line-chart-last">
          <span className="ll-line-chart-room">{lastText}</span>
          <svg className="ll-line-chart-last-drawing" focusable="false">
            <text className="ll-line-chart-value" y={`${y(points[last].value)}%`} dy="0.35em">
              {lastText}
            </text>
          </svg>
        </div>
        <svg className="ll-line-chart-labels" focusable="false">
          {axis.map((i) => (
            <text
              key={i}
              className="ll-line-chart-label"
              x={`${x(i)}%`}
              y="1em"
              textAnchor={anchor(i)}
            >
              {points[i].label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}
