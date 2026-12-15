import React from "react";

export interface KbdProps {
  keys: string[];
}

export function Kbd({ keys }: KbdProps) {
  if (keys.length === 0) return null;
  return (
    <kbd className="ll-kbd">
      {keys.map((key, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="ll-kbd-plus"> + </span>}
          <kbd className="ll-kbd-key">{key}</kbd>
        </React.Fragment>
      ))}
    </kbd>
  );
}
