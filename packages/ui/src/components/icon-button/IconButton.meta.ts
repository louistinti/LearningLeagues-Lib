export const meta = {
  name: "IconButton",
  category: "action",
  useWhen:
    "A compact action whose icon everyone knows: close, menu, search, previous, next. If the meaning needs a word, use Button.",
  description:
    "A square button that shows one icon. Its label is required and read by screen readers. With an address it becomes a link.",
  variants: [],
  examples: [
    { label: "Close", props: { icon: "close", label: "Close" } },
    { label: "Open the menu", props: { icon: "menu", label: "Open menu" } },
    { label: "As a link", props: { icon: "arrow-right", label: "Next guide", href: "Mid.html" } },
  ],
  states: [
    { state: "default", note: "Dim icon in a quiet border." },
    { state: "hover", note: "Icon and border take the accent." },
    { state: "focus-visible", note: "A 2px accent ring, 3px outside the border." },
  ],
  guidelines: {
    golden: [
      {
        rule: "The label is the button",
        detail:
          "Write what happens, such as Close or Next guide. It is the only text a screen reader gets.",
      },
    ],
    do: ["Use it for close, menu, search, previous and next."],
    dont: [
      "Don't use it when people could hesitate about the icon: use Button with a word.",
      "Don't put two with the same label next to each other.",
    ],
  },
};
