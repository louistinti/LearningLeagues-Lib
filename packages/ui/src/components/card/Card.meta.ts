import React from "react";

const art = React.createElement(
  "svg",
  { viewBox: "0 0 320 120", fill: "none", stroke: "currentColor", strokeWidth: "1" },
  React.createElement("path", { d: "M0 120L160 20l160 100M60 120l100-62 100 62M160 20v100" }),
);

export const meta = {
  name: "Card",
  category: "layout",
  useWhen:
    "A framed block for one thing: a lesson, a role, a skill, a champion, a panel. For a tip or a warning inside an article use Callout, for a mistake with its fix use ErrorCard, for a screen with nothing to show use EmptyState.",
  description:
    "The library's framed surface. Every part is optional: media on top, an eyebrow, a title, a small note at the top right, a body and a footer. With an address the whole card is a link named by its title.",
  variants: [
    { variant: "corners none" },
    { variant: "corners pair" },
    { variant: "corners all" },
    { variant: "rail" },
  ],
  stage: "block",
  examples: [
    {
      label: "Lesson card, the whole card is a link",
      props: {
        eyebrow: "Vision",
        meta: "18 min",
        title: "Place your first wards",
        corners: "pair",
        href: "#",
        footer: "Iron to Gold",
      },
      children: "When to place, when to wait, when to cancel. Four spots that change your game.",
    },
    {
      label: "Champion card, with media",
      props: {
        media: art,
        eyebrow: "Engage",
        meta: "Easy",
        title: "Leona",
        footer: "Full profile soon",
      },
      children: "Point-and-click engage. She teaches you when a fight is worth starting.",
      code: `<Card
  media={<img src="assets/leona.jpg" alt="" />}
  eyebrow="Engage"
  meta="Easy"
  title="Leona"
  footer="Full profile soon"
>
  Point-and-click engage. She teaches you when a fight is worth starting.
</Card>`,
    },
    {
      label: "Exercise, with the rail",
      props: { rail: true, title: "Ten minutes of last hits", headingLevel: 4 },
      children: "Practice tool, no items, no abilities. Aim for 80 minions by minute ten.",
    },
    {
      label: "Where the reader is",
      props: { title: "Jungle", href: "#", current: true, meta: "Guide 2 of 5" },
      children: "You set the pace of the map.",
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "One card, one subject, one destination",
        detail:
          "With href or onClick the whole surface leads to one place. Extra links belong in the footer, where they stay clickable.",
      },
      {
        rule: "The title is the name of the link",
        detail:
          "Screen readers hear only the title, so write where it leads: Place your first wards, not Read more.",
      },
      {
        rule: "The grid sets the size",
        detail:
          "Cards placed directly in a grid or a flex row share one height, and the footer sits at the bottom. With a list, give each li display: grid.",
      },
    ],
    do: [
      "Set headingLevel to fit the page: 3 under a section title.",
      "Use corners for the cards that matter most on the page, none for quiet panels.",
      "Use the rail for an exercise inside an article.",
      "Pass onClick without href when the card opens something on the same page, such as a Dialog.",
    ],
    dont: [
      "Don't wrap a Card in a link or a button: pass href or onClick.",
      "Don't put a card inside a card.",
      "Don't repeat the title's destination as a second link in the footer.",
      "Don't put a link inside the title of a clickable card.",
    ],
  },
};
