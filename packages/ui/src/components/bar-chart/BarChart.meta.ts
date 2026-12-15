export const meta = {
  name: "BarChart",
  category: "data-display",
  useWhen:
    "One value for each of two to eight categories, to compare their size: KDA per role, games per day of the week. For a value over time use LineChart, for a ranking with long names use RankedList.",
  description:
    "Vertical accent bars over dashed gridlines, with each value printed above its bar. It fills the width it is given and starts at zero.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "KDA per role",
      props: {
        label: "KDA per role",
        unit: "KDA",
        data: [
          { label: "Top", value: 1.8 },
          { label: "Jng", value: 2.5 },
          { label: "Mid", value: 2.1 },
          { label: "Adc", value: 3.1 },
          { label: "Sup", value: 3.7 },
        ],
      },
    },
    {
      label: "Percentages, out of 100",
      props: {
        label: "Win rate per patch",
        unit: "%",
        max: 100,
        data: [
          { label: "26.1", value: 48 },
          { label: "26.2", value: 52 },
          { label: "26.3", value: 0 },
          { label: "26.4", value: 61 },
        ],
      },
    },
    { label: "Nothing to show yet", props: { label: "Games per day", data: [] } },
  ],
  guidelines: {
    golden: [
      {
        rule: "Bars start at zero",
        detail:
          "The length is the value, so there is no min. To show small changes around a high value, use LineChart.",
      },
    ],
    do: [
      "Keep labels to three or four letters when there are more than four bars.",
      "Put the unit in unit: it is shown once above the axis and read after each value.",
      "Set max when the scale has a known end, such as 100 for a percentage.",
    ],
    dont: [
      "Don't pass negative values: they are drawn as an empty bar, with the number still printed.",
      "Don't go over eight bars: the values collide on a phone.",
      "Don't repeat the numbers in a table below: the chart already prints them.",
    ],
  },
};
