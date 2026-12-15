export const meta = {
  name: "ArrowLink",
  category: "navigation",
  useWhen:
    "A quiet link to the next thing to read, at the foot of a card or a section. For the main action of a page, use Button.",
  description:
    "A small mono link in the accent colour, with an arrow. It can point back, or open another site in a new tab.",
  variants: [{ variant: "forward" }, { variant: "back" }],
  examples: [
    { label: "Foot of a card", props: { href: "Support.html" }, children: "Full profile" },
    {
      label: "Back",
      props: { href: "Glossary.html", direction: "back" },
      children: "Back to the glossary",
    },
    {
      label: "Another site",
      props: {
        href: "https://www.leagueoflegends.com/en-us/news/tags/patch-notes/",
        external: true,
      },
      children: "Official patch notes",
    },
  ],
  states: [
    { state: "default", note: "Accent text and arrow." },
    { state: "hover", note: "The words are underlined." },
    { state: "focus-visible", note: "A 2px accent ring, 3px outside the link." },
  ],
  guidelines: {
    golden: [
      {
        rule: "Name the destination",
        detail:
          "Screen reader users jump from link to link, so Full profile of Thresh works where Read more does not.",
      },
    ],
    do: [
      "Use external for every link that leaves the site.",
      "Let the card or the section place it and draw any rule above it.",
    ],
    dont: [
      "Don't type an arrow in the text: the component draws it.",
      "Don't use it inside a sentence: write a plain link.",
    ],
  },
};
