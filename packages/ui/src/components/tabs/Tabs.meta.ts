import React from "react";

const runes = (rows: [string, string][]) =>
  React.createElement(
    "table",
    null,
    React.createElement(
      "thead",
      null,
      React.createElement(
        "tr",
        null,
        React.createElement("th", { scope: "col" }, "Slot"),
        React.createElement("th", { scope: "col" }, "Choice"),
      ),
    ),
    React.createElement(
      "tbody",
      null,
      rows.map(([slot, choice]) =>
        React.createElement(
          "tr",
          { key: slot },
          React.createElement("th", { scope: "row" }, slot),
          React.createElement("td", null, choice),
        ),
      ),
    ),
  );

export const meta = {
  name: "Tabs",
  category: "navigation",
  useWhen:
    "Two to four versions of the same content, where people read one at a time: one build per archetype. If they need to compare them, show them all. For links to other pages, use Menu or plain links.",
  description:
    "A full-width strip of tabs above one visible panel. The arrow keys move between the tabs and show each panel at once. The strip stacks when it is narrow, as on phones.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "Build per archetype",
      props: {
        label: "Archetype",
        items: [
          {
            id: "enchanter",
            tag: "01",
            label: "Enchanter",
            panel: runes([
              ["Rune", "Summon Aery"],
              ["Item", "Ardent Censer"],
              ["Boots", "Ionian Boots of Lucidity"],
            ]),
          },
          {
            id: "engage",
            tag: "02",
            label: "Engage",
            panel: runes([
              ["Rune", "Aftershock"],
              ["Item", "Locket of the Iron Solari"],
              ["Boots", "Mobility Boots"],
            ]),
          },
          {
            id: "poke",
            tag: "03",
            label: "Poke",
            panel: runes([
              ["Rune", "Arcane Comet"],
              ["Item", "Luden's Companion"],
              ["Boots", "Sorcerer's Shoes"],
            ]),
          },
        ],
      },
      code: `<Tabs
  label="Archetype"
  items={[
    { id: "enchanter", tag: "01", label: "Enchanter", panel: <p>Summon Aery, then Ardent Censer.</p> },
    { id: "engage", tag: "02", label: "Engage", panel: <p>Aftershock, then Locket of the Iron Solari.</p> },
    { id: "poke", tag: "03", label: "Poke", panel: <p>Arcane Comet, then Luden's Companion.</p> },
  ]}
/>`,
    },
    {
      label: "Without tags, second tab open",
      props: {
        label: "Vision plan",
        defaultValue: "red",
        items: [
          { id: "blue", label: "Blue side", panel: "Ward the river bush before you push." },
          { id: "red", label: "Red side", panel: "Ward the tribush, then look at the river." },
        ],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "Same question, different answer",
        detail:
          "Every panel answers the same question for another case. If the panels have nothing in common, use sections.",
      },
      {
        rule: "Nothing vital in a closed panel",
        detail: "Most people only read the first tab. Put the most common case there.",
      },
    ],
    do: [
      "Keep each label to one or two words.",
      "Use value with onChange when the page must know which tab is open.",
    ],
    dont: [
      "Don't use it for steps that people follow in order.",
      "Don't put a strip of tabs inside a panel.",
    ],
  },
};
