import React from "react";

const LADDER_COLUMNS = [
  { key: "rank", label: "#", mono: true },
  { key: "player", label: "Player", rowHeader: true },
  { key: "tier", label: "Tier", mono: true },
  { key: "lp", label: "LP", mono: true, align: "end" },
  { key: "change", label: "24h", mono: true, align: "end" },
];

export const meta = {
  name: "DataTable",
  category: "data-display",
  useWhen:
    "Rows that share the same columns, to compare or look up: a ladder, matchups, match history. For one name and one text per row use DescriptionList, for a ranking with bars use RankedList.",
  description:
    "A framed table with mono headers and dashed rows. It can highlight the reader's own row, and it scrolls sideways inside its frame when it is too wide. It does not sort.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "A ladder, with the reader's own row",
      props: {
        caption: "Weekly, cohort 14",
        note: "2,418 players",
        columns: LADDER_COLUMNS,
        rows: [
          {
            id: "wardingshogun",
            cells: {
              rank: "04",
              player: "WardingShogun",
              tier: "Platinum I",
              lp: 198,
              change: "+22",
            },
          },
          {
            id: "lumi",
            highlight: true,
            cells: { rank: "05", player: "Lumi", tier: "Platinum II", lp: 162, change: "+18" },
          },
          {
            id: "bluepillbot",
            cells: {
              rank: "06",
              player: "BluePillBot",
              tier: "Platinum II",
              lp: 154,
              change: "-10",
            },
          },
        ],
      },
    },
    {
      label: "Sentences in the cells",
      props: {
        caption: "Support matchups",
        stacked: true,
        hideCaption: true,
        columns: [
          { key: "champion", label: "Matchup", rowHeader: true },
          { key: "level", label: "Difficulty", mono: true },
          { key: "win", label: "You win if" },
          { key: "lose", label: "You lose if" },
        ],
        rows: [
          {
            id: "blitzcrank",
            cells: {
              champion: "Blitzcrank",
              level: "Hard",
              win: React.createElement("strong", null, "You stay behind your minions"),
              lose: "You walk up before his hook is down",
            },
          },
          {
            id: "soraka",
            cells: {
              champion: "Soraka",
              level: "Easy",
              win: React.createElement("strong", null, "You force short trades at level 2"),
              lose: "You let her heal for ten minutes",
            },
          },
        ],
      },
      code: `<DataTable
  caption="Support matchups"
  stacked
  hideCaption
  columns={[
    { key: "champion", label: "Matchup", rowHeader: true },
    { key: "level", label: "Difficulty", mono: true },
    { key: "win", label: "You win if" },
    { key: "lose", label: "You lose if" },
  ]}
  rows={[
    {
      id: "blitzcrank",
      cells: {
        champion: "Blitzcrank",
        level: "Hard",
        win: <strong>You stay behind your minions</strong>,
        lose: "You walk up before his hook is down",
      },
    },
    {
      id: "soraka",
      cells: {
        champion: "Soraka",
        level: "Easy",
        win: <strong>You force short trades at level 2</strong>,
        lose: "You let her heal for ten minutes",
      },
    },
  ]}
/>`,
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "One column names the row",
        detail:
          "Set rowHeader on it, such as the player or the champion. Screen readers repeat it for every cell.",
      },
      {
        rule: "highlight means you",
        detail: "It writes You beside the name. Use it for the reader's own row and nothing else.",
      },
    ],
    do: [
      "Align numbers to the end and set mono on them.",
      "Give the rows in the order you want: the table does not sort.",
      "Set stacked when the cells hold sentences; leave it out for figures, which people compare down a column.",
      "Keep the caption even when a title is above: hide it with hideCaption.",
    ],
    dont: ["Don't use it to lay out a page.", "Don't add your own scrolling box around it."],
  },
};
