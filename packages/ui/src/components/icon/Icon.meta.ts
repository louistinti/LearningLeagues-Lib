export const meta = {
  name: "Icon",
  category: "data-display",
  useWhen:
    "A small line drawing next to a word, in the colour of that word. For a button that shows only an icon, use IconButton.",
  description:
    "The library's line icons, drawn on one 24-unit grid and coloured by the text around them. Decorative by default; a label turns the icon into an image with a name.",
  variants: [{ variant: "sm" }, { variant: "md" }, { variant: "lg" }],
  examples: [
    { label: "Compass", props: { name: "compass", size: "lg" } },
    { label: "Ward", props: { name: "ward", size: "lg" } },
    { label: "Arrow, default size", props: { name: "arrow-right" } },
    { label: "With a meaning of its own", props: { name: "crown", size: "lg", label: "Rank 1" } },
  ],
  guidelines: {
    golden: [
      {
        rule: "Decorative unless labelled",
        detail:
          "Without a label the icon is hidden from screen readers, because the word beside it already says it.",
      },
      {
        rule: "The text decides the colour",
        detail: "The icon draws in currentColor. Colour the text, never the icon.",
      },
    ],
    do: [
      "Pass label only when the icon stands alone and means something.",
      "Use sm inside small mono text, md beside body text, lg for a standalone mark.",
    ],
    dont: [
      "Don't make an icon clickable by itself: use IconButton.",
      "Don't draw a new inline SVG when a name here fits.",
    ],
  },
};
