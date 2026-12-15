export const meta = {
  name: "Switch",
  category: "input",
  useWhen:
    "A setting that turns on or off and applies at once, with no submit button. If the answer is sent with a form, or ticks off a task, use Checkbox.",
  description:
    "An on and off control for a setting that applies the moment it moves. The thumb sits on the left when off and on the right when on.",
  variants: [],
  examples: [
    {
      label: "On, with help",
      props: {
        label: "Competition mode",
        help: "Hides the beginner tips in every guide.",
        defaultChecked: true,
      },
    },
    {
      label: "Off, controlled",
      props: { label: "Show French terms", checked: false, onChange: () => {} },
      code: `const [french, setFrench] = React.useState(false);

<Switch label="Show French terms" checked={french} onChange={setFrench} />`,
    },
    { label: "Disabled", props: { label: "Sync with the client", disabled: true } },
  ],
  guidelines: {
    golden: [
      {
        rule: "It applies at once",
        detail: "Change the setting in onChange. If people must press Save, use Checkbox.",
      },
      {
        rule: "The label names the setting",
        detail:
          "Write Competition mode, not Turn on competition mode. It must not change with the state.",
      },
    ],
    do: ["Keep the result of the switch visible, or say it in help."],
    dont: [
      "Don't use it for a choice between two things, such as EUW or NA: use ChoiceGroup.",
      "Don't write On or Off in the label: the thumb and screen readers already say it.",
    ],
  },
};
