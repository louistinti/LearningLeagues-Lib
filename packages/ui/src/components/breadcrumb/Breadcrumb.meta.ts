export const meta = {
  name: "Breadcrumb",
  category: "navigation",
  useWhen:
    "Where the page sits in the site, above its title. For moving through the sections of one page, use Toc.",
  description:
    "The path from the home page to the current one. Every step but the last is a link; the last one is the page you are on.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "Role guide",
      props: {
        items: [
          { label: "Home", href: "index.html" },
          { label: "Roles", href: "index.html#roles" },
          { label: "Support" },
        ],
      },
    },
    {
      label: "A step without a page of its own",
      props: {
        label: "You are here",
        items: [
          { label: "Home", href: "index.html" },
          { label: "Macro" },
          { label: "Wave management", href: "Waves.html" },
          { label: "How to freeze a lane when the enemy jungler is near" },
        ],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The last step is this page",
        detail: "It is never a link, even when it has an address, and it is marked as current.",
      },
    ],
    do: ["Start with Home.", "Use the same words as the titles of the pages."],
    dont: [
      "Don't use it on the home page.",
      "Don't add a separator in the labels: the component draws it.",
    ],
  },
};
