import React from "react";
import { Eyebrow } from "../eyebrow/Eyebrow.tsx";

export interface ErrorCardProps {
  title: React.ReactNode;
  symptom: React.ReactNode;
  cause: React.ReactNode;
  fix: React.ReactNode;
  num?: string;
  headingLevel?: 2 | 3 | 4;
  labels?: { symptom?: string; cause?: string; fix?: string };
  alignRows?: boolean;
}

export function ErrorCard({
  title,
  symptom,
  cause,
  fix,
  num,
  headingLevel = 3,
  labels = {},
  alignRows = false,
}: ErrorCardProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const rows: [string, React.ReactNode][] = [
    [labels.symptom ?? "Symptom", symptom],
    [labels.cause ?? "Cause", cause],
    [labels.fix ?? "Fix", fix],
  ];
  return (
    <article className={`ll-error-card${alignRows ? " ll-error-card--aligned" : ""}`}>
      <div className="ll-error-card-head">
        {num ? (
          <span className="ll-error-card-num" aria-hidden="true">
            {num}
          </span>
        ) : null}
        <Heading className="ll-error-card-title">{title}</Heading>
      </div>
      <dl className="ll-error-card-list">
        {rows.map(([label, text], i) => (
          <div className="ll-error-card-row" key={i}>
            <dt className="ll-error-card-label">
              <Eyebrow tone="accent">{label}</Eyebrow>
            </dt>
            <dd className="ll-error-card-text">{text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
