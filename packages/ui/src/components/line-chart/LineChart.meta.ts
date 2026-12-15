export const meta = {
  name: "LineChart",
  category: "data-display",
  useWhen:
    "One value that changes over time: LP over a season, win rate per patch. For separate categories use BarChart, for the latest figure alone use Stat.",
  description:
    "One accent line over dashed gridlines. The last value is printed at the end of the line, and the axis shows the first, middle and last labels.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "LP over nine matches",
      props: {
        label: "LP over the last nine matches",
        min: 0,
        max: 80,
        data: [
          { label: "M1", value: 20 },
          { label: "M2", value: 35 },
          { label: "M3", value: 28 },
          { label: "M4", value: 42 },
          { label: "M5", value: 38 },
          { label: "M6", value: 55 },
          { label: "M7", value: 48 },
          { label: "M8", value: 62 },
          { label: "M9", value: 70 },
        ],
      },
    },
    {
      label: "Scale chosen from the data, with a format",
      props: {
        label: "Win rate per patch",
        format: (n: number) => `${n.toFixed(1)}%`,
        data: [
          { label: "26.1", value: 54.2 },
          { label: "26.2", value: 53.1 },
          { label: "26.3", value: 51.8 },
          { label: "26.4", value: 52.4 },
          { label: "26.5", value: 50.6 },
        ],
      },
      code: `<LineChart
  label="Win rate per patch"
  format={(n) => \`\${n.toFixed(1)}%\`}
  data={[
    { label: "26.1", value: 54.2 },
    { label: "26.2", value: 53.1 },
    { label: "26.3", value: 51.8 },
    { label: "26.4", value: 52.4 },
    { label: "26.5", value: 50.6 },
  ]}
/>`,
    },
    {
      label: "A single point",
      props: { label: "LP since placement", data: [{ label: "Placement", value: 40 }] },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "Read the axis",
        detail:
          "Without min, the scale starts near the lowest value, so a small change looks large. Set min and max when people compare two charts.",
      },
    ],
    do: [
      "Give the points in time order, at regular intervals.",
      "Keep labels under ten characters: 26.4, M12, 3 Mar.",
      "Put the unit in format, or in the title above the chart.",
    ],
    dont: [
      "Don't draw two series with two charts on top of each other.",
      "Don't use it for categories without an order.",
    ],
  },
};
