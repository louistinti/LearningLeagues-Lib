export const meta = {
  name: "TextField",
  category: "input",
  useWhen:
    "The person types a value: a name, an email, a search, a longer message (multiline). To pick from a known list, use SelectField or ChoiceGroup.",
  description:
    "A labelled text control, on one line or several. It carries its help text and its error message, and tells screen readers about both.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "With help",
      props: {
        label: "Summoner name",
        name: "summoner",
        defaultValue: "HextechMain",
        help: "The name shown in the client, without the tag.",
        required: true,
        autoComplete: "off",
      },
    },
    {
      label: "Search, controlled",
      props: {
        label: "Find a champion",
        type: "search",
        value: "",
        placeholder: "Lulu, Thresh, Nautilus...",
        onChange: () => {},
      },
      code: `const [query, setQuery] = React.useState("");

<TextField
  label="Find a champion"
  type="search"
  value={query}
  placeholder="Lulu, Thresh, Nautilus..."
  onChange={setQuery}
/>`,
    },
    {
      label: "In error",
      props: {
        label: "Email",
        type: "email",
        name: "email",
        defaultValue: "hextech.main",
        error: "Add the part after the @, as in you@example.com.",
        autoComplete: "email",
      },
    },
    {
      label: "Several lines",
      props: {
        label: "What went wrong in your last game?",
        name: "review",
        multiline: true,
        rows: 4,
        placeholder: "I lost lane at level 3 because...",
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The label stays visible",
        detail:
          "A placeholder disappears as soon as someone types. It gives an example, never the name of the field.",
      },
      {
        rule: "An error says how to fix it",
        detail:
          "The component already writes Error: before the message. Continue with the correction, in one sentence.",
      },
    ],
    do: [
      "Set autoComplete on personal data, such as email or name.",
      "After a failed submit, move the focus to the first field in error: its message is then read out.",
      "Pass value with onChange to control it, or defaultValue to let the form keep it.",
    ],
    dont: [
      "Don't use a placeholder instead of label or help.",
      "Don't show an error while the person is still typing: wait until they leave the field or submit.",
    ],
  },
};
