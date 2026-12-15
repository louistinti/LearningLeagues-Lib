export const meta = {
  name: "DescriptionList",
  category: "data-display",
  useWhen:
    "Pairs of a name and its text: a rune page, a build path, glossary entries. For several values per line use DataTable, for one key figure use Stat.",
  description:
    "Rows of a term and its description, separated by dashed lines. Spec has a narrow mono term for settings, glossary a wide serif term for definitions. The two stack on phones.",
  variants: [{ variant: "spec" }, { variant: "glossary" }],
  stage: "block",
  examples: [
    {
      label: "Spec: a build",
      props: {
        items: [
          { term: "Starter", description: "World Atlas, two Health Potions" },
          { term: "First back", description: "Boots and a Control Ward" },
          { term: "Core", description: "Moonstone Renewer, then Redemption" },
          { term: "Situational", description: "Mikael's Blessing against heavy crowd control" },
        ],
      },
    },
    {
      label: "Glossary: definitions",
      props: {
        variant: "glossary",
        items: [
          {
            term: "Freeze",
            description:
              "Keeping the minion wave in front of your tower, so your opponent must walk into danger to farm.",
          },
          {
            term: "Roam",
            description:
              "Leaving your lane for a short time to create an advantage somewhere else.",
          },
          {
            term: "Wave management",
            description: "Deciding where the minions meet, and when they reach a tower.",
          },
        ],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The term names, the description answers",
        detail:
          "Someone should find a line by reading the terms alone. Keep them to one or two words.",
      },
    ],
    do: [
      "Use spec inside a card or a narrow column, glossary at the full width of the page.",
      "Write terms in normal case: the capitals of spec are CSS.",
    ],
    dont: ["Don't use it for steps in order.", "Don't use it to lay out a form."],
  },
};
