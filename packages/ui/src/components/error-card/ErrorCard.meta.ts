export const meta = {
  name: "ErrorCard",
  category: "data-display",
  useWhen:
    "A common mistake taught in three steps: what it looks like, why it happens, how to fix it. It is lesson content. For a message about a problem in the product use Callout.",
  description:
    "The mistake template of the role guides: a title, then Symptom, Cause and Fix in that order, with an optional number.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "Numbered mistake",
      props: {
        num: "01",
        title: "Warding too late",
        symptom: "You place the ward as the enemy jungler walks out of the river.",
        cause: "You wait for the danger before you think about vision.",
        fix: "Ward at 2:45, before the first gank is possible. Tie it to the wave, not to fear.",
      },
    },
    {
      label: "Without a number, other labels",
      props: {
        title: "Chasing past the river",
        symptom: "You win the trade, follow the kill, and die to three people.",
        cause: "You look at one health bar instead of the map.",
        fix: "Stop at the river unless you can name where all five enemies are.",
        labels: { symptom: "What you see", cause: "Why", fix: "Do this" },
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "Three parts, always in this order",
        detail: "Symptom, cause, fix. If a part has nothing to say, this is not the right block.",
      },
      {
        rule: "The fix is an instruction",
        detail: "Start with a verb, and give a moment or a number the player can check.",
      },
    ],
    do: [
      "Keep each part to one or two sentences, so the cards of one row stay close in height.",
      "Pass num as you want it shown, such as 01: the product counts.",
    ],
    dont: [
      "Don't use it to report an error of the product.",
      "Don't rely on the number: screen readers skip it.",
    ],
  },
};
