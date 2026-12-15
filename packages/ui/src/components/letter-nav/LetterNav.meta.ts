const letters = (text: string, missing = "") =>
  [...text].map((l) =>
    missing.includes(l) ? { label: l } : { label: l, href: `#letter-${l.toLowerCase()}` },
  );

export const meta = {
  name: "LetterNav",
  category: "navigation",
  useWhen:
    "Jumping to a letter in a long A to Z list such as the glossary. For the titled sections of a page, use Toc.",
  description:
    "A row of square chips, one per letter. A letter with no entry stays visible but is not a link.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "The whole alphabet",
      props: { items: letters("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "NOQUXYZ") },
    },
    {
      label: "Only the letters in use",
      props: {
        label: "Jump to a champion letter",
        items: [{ label: "0-9", href: "#letter-0-9" }, ...letters("ABCEJLT")],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "One chip, one group",
        detail: "Each href is the id of the group that starts with that letter, such as #letter-a.",
      },
    ],
    do: [
      "Leave out href when a letter has no entry.",
      "Give each group a scroll-margin-top when the page has a sticky header.",
    ],
    dont: [
      "Don't use it for words: the chips are made for one to three characters.",
      "Don't use it to filter a list: these are links to places on the page.",
    ],
  },
};
