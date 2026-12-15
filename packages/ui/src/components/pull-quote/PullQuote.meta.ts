export const meta = {
  name: "PullQuote",
  category: "typography",
  useWhen:
    "One strong sentence that deserves to stand out of an article or a result, quoted or pulled from the text. For advice or a warning use Callout.",
  description:
    "A serif italic sentence beside a 2 pixel accent line, with an optional source underneath.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "With a source",
      props: { source: "Support guide, chapter one" },
      children: "You win the lane with the wards nobody thanks you for.",
    },
    {
      label: "Sentence only",
      props: {},
      children:
        "You read the map before you read your own health bar. The jungle suits people who like to decide for everyone.",
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "One idea, two sentences at most",
        detail: "A longer passage loses its weight in italic. Leave it in the text.",
      },
    ],
    do: [
      "Pass source when someone else said it.",
      "Let the page set the width: 50 to 60 characters per line read best.",
    ],
    dont: [
      "Don't add quotation marks: the line and the italic already say it.",
      "Don't use two in the same section.",
      "Don't use it as a heading.",
    ],
  },
};
