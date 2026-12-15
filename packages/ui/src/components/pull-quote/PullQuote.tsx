import React from "react";

export interface PullQuoteProps {
  children: React.ReactNode;
  source?: React.ReactNode;
}

export function PullQuote({ children, source }: PullQuoteProps) {
  return (
    <figure className="ll-pull-quote">
      <blockquote className="ll-pull-quote-text">{children}</blockquote>
      {source ? <figcaption className="ll-pull-quote-source">{source}</figcaption> : null}
    </figure>
  );
}
