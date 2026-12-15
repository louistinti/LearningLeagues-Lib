export const meta = {
  name: "Kbd",
  category: "typography",
  useWhen:
    "A key or a key combination named in a sentence or a hint line. For a short label that is not a key use Badge.",
  description:
    "Small mono keycaps inside running text. Several keys are one combination, pressed together and joined by a plus.",
  variants: [],
  examples: [
    { label: "A combination", props: { keys: ["Ctrl", "K"] } },
    { label: "One key", props: { keys: ["Backspace"] } },
    { label: "Three keys", props: { keys: ["Ctrl", "Shift", "P"] } },
  ],
  guidelines: {
    golden: [
      {
        rule: "One Kbd is one gesture",
        detail:
          "Keys pressed together share one Kbd. Keys to choose from, such as A, B, C or D to answer, are four Kbd side by side.",
      },
    ],
    do: [
      "Write the name printed on the key: Ctrl, Backspace, Enter.",
      "Put it in the sentence that says what the key does.",
    ],
    dont: [
      "Don't use symbols such as ⌫ or ⌘ alone: many screen readers skip them.",
      "Don't use it as a button: it presses nothing.",
    ],
  },
};
