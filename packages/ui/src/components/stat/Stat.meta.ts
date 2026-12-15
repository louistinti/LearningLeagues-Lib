export const meta = {
  name: "Stat",
  category: "data-display",
  useWhen:
    "One figure people should notice: a win rate, games played, an average. For several values to compare use DataTable or BarChart, for progress towards an end use ProgressBar.",
  description:
    "A large serif number with its label, an optional unit and a note. It has no frame, so it works alone in a card or repeated in a row the page builds.",
  variants: [{ variant: "md" }, { variant: "lg" }],
  examples: [
    {
      label: "Large, with a trend",
      props: {
        label: "Win rate, last 30 games",
        value: "62",
        unit: "%",
        note: "+4.2 vs patch 26.W",
        trend: "up",
        size: "lg",
      },
    },
    { label: "In a row", props: { label: "Games played", value: "147", note: "this season" } },
    {
      label: "Going down",
      props: {
        label: "Vision score per game",
        value: "38",
        note: "-3 vs last patch",
        trend: "down",
      },
    },
    {
      label: "A word as the value",
      props: { label: "Most played", value: "Lulu", note: "61 games" },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The label says what is counted",
        detail:
          "Put the period in it too: Win rate, last 30 games. It is read before the number, at both sizes.",
      },
    ],
    do: [
      "Use lg for one figure per view, md for a row of up to four.",
      "Build the row with your own grid: each Stat fills the cell it is given.",
      "Start a trend note with the signed change, such as +4.2 vs last patch.",
    ],
    dont: [
      "Don't put the unit inside value when there is one: use unit.",
      "Don't set trend when a higher number is bad news: up is always green. Write the note without it.",
    ],
  },
};
