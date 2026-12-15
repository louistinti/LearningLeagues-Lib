export const meta = {
  name: "ChoiceGroup",
  category: "input",
  useWhen:
    "One answer among two to six, all visible: a quiz question, a short preference. With a longer list, use SelectField. If several answers can be true, use Checkbox for each.",
  description:
    "A question with one answer. Each option is a full-width row, or a card when the labels are short and the choice matters.",
  variants: [{ variant: "rows" }, { variant: "cards" }],
  stage: "block",
  examples: [
    {
      label: "Quiz question, controlled",
      props: {
        label: "Your lane is pushed. What do you do?",
        markers: true,
        value: "ward",
        options: [
          { value: "recall", label: "Recall at once, whatever my gold." },
          { value: "ward", label: "Ward the river, then look at the map." },
          { value: "trade", label: "Stay and trade under their tower." },
        ],
        onChange: () => {},
      },
      code: `const [answer, setAnswer] = React.useState("");

<ChoiceGroup
  label="Your lane is pushed. What do you do?"
  markers
  value={answer}
  options={[
    { value: "recall", label: "Recall at once, whatever my gold." },
    { value: "ward", label: "Ward the river, then look at the map." },
    { value: "trade", label: "Stay and trade under their tower." },
  ]}
  onChange={setAnswer}
/>`,
    },
    {
      label: "Cards with a description",
      props: {
        label: "How do you want to learn?",
        layout: "cards",
        name: "path",
        defaultValue: "basics",
        options: [
          {
            value: "basics",
            label: "Start with the basics",
            description: "Waves, vision and trades, in order.",
          },
          {
            value: "role",
            label: "Go straight to my role",
            description: "The guide of one lane, from draft to late game.",
          },
        ],
      },
    },
    {
      label: "In error, one option closed",
      props: {
        label: "Pick a format",
        name: "format",
        error: "Pick a format to continue.",
        options: [
          { value: "solo", label: "Solo queue" },
          { value: "flex", label: "Flex queue" },
          {
            value: "clash",
            label: "Clash",
            description: "Opens on the next tournament weekend.",
            disabled: true,
          },
        ],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The label asks, the options answer",
        detail: "Write options that read alike and exclude each other, so one fits without doubt.",
      },
      {
        rule: "Picking is not submitting",
        detail:
          "The arrow keys pick as they move. Go to the next question on a button, never in onChange.",
      },
    ],
    do: [
      "Use hideLabel when a heading right above already asks the question. Keep label anyway: screen readers need it.",
      "Use markers when the text around refers to answer A or B.",
      'For a controlled group with nothing picked yet, pass value="".',
    ],
    dont: [
      "Don't use cards for long sentences: rows read faster.",
      "Don't put links or buttons in an option: the whole option is the target.",
    ],
  },
};
