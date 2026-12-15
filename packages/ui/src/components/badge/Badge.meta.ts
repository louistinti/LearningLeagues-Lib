export const meta = {
  name: "Badge",
  category: "data-display",
  useWhen:
    "A short fact attached to something: a difficulty, a result, a region, a patch. For a rank use TierBadge, for a label above a title use Eyebrow, for something to click use Button.",
  description:
    "A one or two word label in mono capitals, outlined or on a soft fill, in five tones. It is static: it never filters, opens or removes anything.",
  variants: [{ variant: "outline" }, { variant: "soft" }],
  examples: [
    { label: "Accent", props: { tone: "accent" }, children: "EUW" },
    { label: "Neutral", props: {}, children: "Patch 26.X" },
    { label: "Success, soft", props: { tone: "success", variant: "soft" }, children: "Win" },
    { label: "Danger, soft", props: { tone: "danger", variant: "soft" }, children: "Loss" },
  ],
  guidelines: {
    golden: [
      {
        rule: "The word carries the meaning",
        detail:
          "Write Win, Loss, Hard. The tone only repeats what the word already says, for people who cannot see the colour.",
      },
    ],
    do: [
      "Keep it to one or two words, written in normal case: the capitals are CSS.",
      "Use success for easy or won, danger for hard or lost, warn for take care, accent for the one to notice.",
      "Pick one variant per group of badges.",
    ],
    dont: [
      "Don't make it clickable or use it as a filter.",
      "Don't put a sentence in it.",
      "Don't use an outline danger badge in the highlighted row of a DataTable: the contrast is too low there.",
    ],
  },
};
