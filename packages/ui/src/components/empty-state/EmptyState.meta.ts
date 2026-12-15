import React from "react";

export const meta = {
  name: "EmptyState",
  category: "feedback",
  useWhen:
    "The place of a list, a table or a result that has nothing to show yet, with what to do next. For a message about what just happened use Notice, for a tip next to content use Callout.",
  description:
    "A framed block with a line drawing, a title, one or two sentences and one action. Two columns, stacked and centred when it is narrow.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "With an action",
      props: {
        eyebrow: "No matches",
        title: "No games on this patch yet.",
        // Button's own markup, without an address: a static preview.
        action: React.createElement(
          "a",
          { className: "ll-button ll-button--secondary" },
          "See the last patch",
        ),
      },
      children: "Play at least three ranked games on patch 26.12 to unlock your weekly recap.",
      code: `<EmptyState
  eyebrow="No matches"
  title="No games on this patch yet."
  action={<Button variant="secondary" href="#last-patch">See the last patch</Button>}
>
  Play at least three ranked games on patch 26.12 to unlock your weekly recap.
</EmptyState>`,
    },
    {
      label: "Message only",
      props: { title: "No term matches your search." },
      children: "Check the spelling, or look for the English name of the term.",
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "Say what is missing, then what to do",
        detail: "The title states the fact. The text gives the way out, in one or two sentences.",
      },
      {
        rule: "The drawing says nothing",
        detail: "It is hidden from screen readers, so every fact lives in the text.",
      },
    ],
    do: [
      "Offer one action, with the secondary Button when the page has a main action elsewhere.",
      "Set headingLevel to fit the page.",
    ],
    dont: [
      "Don't show it while the content is still loading.",
      "Don't blame the reader or joke about the empty list.",
      "Don't offer more than one action.",
    ],
  },
};
