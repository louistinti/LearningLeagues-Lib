export const meta = {
  name: "TierBadge",
  category: "data-display",
  useWhen:
    "A League of Legends rank, from Iron to Challenger, in a table, a profile or a text row. For any other short label use Badge.",
  description:
    "A rank with its crest: the tier name, its division and the league points. One line for tables and text, or a stacked tile with a large crest.",
  variants: [{ variant: "sm" }, { variant: "lg" }],
  examples: [
    { label: "Tile", props: { tier: "platinum", division: "II", lp: 12, size: "lg" } },
    { label: "In a line", props: { tier: "gold", division: "IV", lp: 68 } },
    { label: "Rank only", props: { tier: "emerald", division: "I" } },
    { label: "Top tier, no division", props: { tier: "challenger", lp: 1204 } },
  ],
  guidelines: {
    golden: [
      {
        rule: "The name is always written",
        detail:
          "The crest colour is decoration. Iron and Grandmaster are too dark to read as text, so the colour never reaches the words.",
      },
    ],
    do: [
      "Use sm in tables, lists and sentences, lg for a profile or a grid of ranks.",
      "Put the lg size inside your own frame: the component draws none.",
    ],
    dont: [
      "Don't write the rank again next to it.",
      "Don't use a tier colour for anything that is not a rank.",
    ],
  },
};
