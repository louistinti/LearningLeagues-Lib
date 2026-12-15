export const meta = {
  name: "Checkbox",
  category: "input",
  useWhen:
    "A yes or no that is submitted with a form, several answers to one question, or a line to tick off a checklist (variant row). For a setting that applies at once, use Switch. For one answer among several, use ChoiceGroup.",
  description:
    "A native checkbox with its label. The row variant is the checklist line of the role guides: full width, and struck through once done.",
  variants: [{ variant: "plain" }, { variant: "row" }],
  stage: "block",
  examples: [
    {
      label: "Checklist row, done",
      props: {
        variant: "row",
        label: "I place a control ward every time I recall.",
        defaultChecked: true,
      },
    },
    {
      label: "Checklist row, controlled",
      props: {
        variant: "row",
        label: "I track the enemy jungler for the first four minutes.",
        checked: false,
        onChange: () => {},
      },
      code: `const [done, setDone] = React.useState(false);

<Checkbox
  variant="row"
  label="I track the enemy jungler for the first four minutes."
  checked={done}
  onChange={setDone}
/>`,
    },
    {
      label: "In a form, with help",
      props: {
        label: "Send me the weekly recap",
        help: "One email every Monday. You can stop it at any time.",
        name: "recap",
        value: "weekly",
        defaultChecked: true,
      },
    },
    {
      label: "Disabled",
      props: { label: "Share my progress with my team", disabled: true },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The label is true when the box is ticked",
        detail: "Write what the person does or accepts. Avoid negative labels.",
      },
    ],
    do: [
      "Stack rows in a list with no gap: their frames join into one.",
      "Give several boxes of one question a fieldset with a legend.",
    ],
    dont: [
      "Don't apply a setting as soon as it is ticked: use Switch for that.",
      "Don't put a link in the label of a row: the whole line is already the target.",
    ],
  },
};
