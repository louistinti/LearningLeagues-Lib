export const meta = {
  name: "RankedList",
  category: "data-display",
  useWhen:
    "Results in order, best first, where the gap between them matters: quiz scores per role, top champions. For several columns use DataTable, for values without a ranking use BarChart.",
  description:
    "An ordered list where each row shows its position, a label, a thin bar and the value as text. The first row takes the accent.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "Quiz result",
      props: {
        label: "Your roles, best match first",
        max: 14,
        items: [
          { id: "support", label: "Support", value: 14, valueText: "14 pts" },
          { id: "mid", label: "Mid", value: 9, valueText: "9 pts" },
          { id: "jungle", label: "Jungle", value: 6, valueText: "6 pts" },
          { id: "adc", label: "ADC", value: 3, valueText: "3 pts" },
          { id: "top", label: "Top", value: 0, valueText: "0 pts" },
        ],
      },
    },
    {
      label: "No winner yet",
      props: {
        label: "Most played champions",
        max: 100,
        highlightFirst: false,
        items: [
          { id: "lulu", label: "Lulu", value: 61, valueText: "61 games" },
          { id: "thresh", label: "Thresh", value: 48, valueText: "48 games" },
          { id: "renata", label: "Renata Glasc", value: 22, valueText: "22 games" },
        ],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The text gives the value",
        detail:
          "The bar only shows the gaps. Write valueText as a person would say it, with its unit: 14 pts, 61 games.",
      },
    ],
    do: [
      "Sort the items before you pass them: the list numbers them as they come.",
      "Use the best score as max to fill the first bar, or the highest possible score to show how far everyone is from it.",
    ],
    dont: [
      "Don't use it for progress through a task: use ProgressBar.",
      "Don't give an icon to some rows only.",
    ],
  },
};
