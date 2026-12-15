import React from "react";

export type Tier =
  | "iron"
  | "bronze"
  | "silver"
  | "gold"
  | "platinum"
  | "emerald"
  | "diamond"
  | "master"
  | "grandmaster"
  | "challenger";

export interface TierBadgeProps {
  tier: Tier;
  division?: "I" | "II" | "III" | "IV";
  lp?: number;
  size?: "sm" | "lg";
}

const TIER_BADGE_NAMES: Record<Tier, string> = {
  iron: "Iron",
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum",
  emerald: "Emerald",
  diamond: "Diamond",
  master: "Master",
  grandmaster: "Grandmaster",
  challenger: "Challenger",
};
const TIER_BADGE_NO_DIVISION: Tier[] = ["master", "grandmaster", "challenger"];

export function TierBadge({ tier, division, lp, size = "sm" }: TierBadgeProps) {
  const rank = division && !TIER_BADGE_NO_DIVISION.includes(tier) ? ` ${division}` : "";
  return (
    <span className={`ll-tier-badge ll-tier-badge--${size}`}>
      <svg
        className={`ll-tier-badge-crest ll-tier-badge-crest--${tier}`}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M32 4l26 14v28L32 60 6 46V18z" />
        {size === "lg" && <path d="M32 14l18 10v16L32 50 14 40V24z" />}
        <path d="M32 20l10 12-10 12-10-12z" fill="currentColor" stroke="none" />
      </svg>
      <span className="ll-tier-badge-text">
        <span className="ll-tier-badge-name">
          {TIER_BADGE_NAMES[tier]}
          {rank}
        </span>
        {lp !== undefined && <span className="ll-tier-badge-lp"> {lp} LP</span>}
      </span>
    </span>
  );
}
