export const meta = {
  name: "Toc",
  category: "navigation",
  useWhen:
    "The contents list of a long page with titled sections, such as a role guide. For a path through the site, use Breadcrumb. For an A to Z list, use LetterNav.",
  description:
    "A titled list of links to the sections of the page. It follows the scroll by itself and marks the section being read.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "Role guide",
      props: {
        activeId: "skills",
        items: [
          { id: "phases", num: "01", label: "Phases" },
          { id: "map", num: "02", label: "Map" },
          { id: "skills", num: "03", label: "Skills" },
          { id: "triangle", num: "04", label: "Triangle" },
          { id: "level-2", num: "05", label: "Level 2 priority" },
        ],
      },
      code: `<Toc
  items={[
    { id: "phases", num: "01", label: "Phases" },
    { id: "map", num: "02", label: "Map" },
    { id: "skills", num: "03", label: "Skills" },
    { id: "triangle", num: "04", label: "Triangle" },
    { id: "level-2", num: "05", label: "Level 2 priority" },
  ]}
/>`,
    },
    {
      label: "Without numbers, own title",
      props: {
        label: "In this guide",
        activeId: "waves",
        items: [
          { id: "waves", label: "Wave management" },
          { id: "vision", label: "Vision" },
          { id: "objectives", label: "Objective timings" },
        ],
      },
      code: `<Toc
  label="In this guide"
  items={[
    { id: "waves", label: "Wave management" },
    { id: "vision", label: "Vision" },
    { id: "objectives", label: "Objective timings" },
  ]}
/>`,
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The page places it",
        detail:
          "Toc has no position of its own. Put it in a side column and make that column sticky if it should stay on screen.",
      },
      {
        rule: "Same ids, same order",
        detail: "Each id is the id of a section on the page, in the order of the page.",
      },
    ],
    do: [
      "Leave out activeId: the component follows the scroll.",
      "Set offset when something other than the site header covers the top of the page.",
    ],
    dont: [
      "Don't use it for fewer than three sections.",
      "Don't add your own scroll handler to the links.",
    ],
  },
};
