const ROLES = [
  { value: "top", label: "Top" },
  { value: "jungle", label: "Jungle" },
  { value: "mid", label: "Mid" },
  { value: "adc", label: "ADC" },
  { value: "support", label: "Support" },
];

export const meta = {
  name: "SelectField",
  category: "input",
  useWhen:
    "One choice in a list of about six or more, or where space is short. With fewer options, or options that need a sentence each, use ChoiceGroup: every answer stays visible.",
  description:
    "A labelled native select. The closed control follows the library; the open list is the one of the device, so phones show their own picker.",
  variants: [],
  stage: "block",
  examples: [
    {
      label: "With a start value",
      props: {
        label: "Main role",
        name: "role",
        defaultValue: "support",
        options: ROLES,
        help: "Sets the guides shown first.",
      },
    },
    {
      label: "With a placeholder, controlled",
      props: {
        label: "Region",
        required: true,
        placeholder: "Choose a region",
        value: "",
        options: [
          { value: "euw", label: "EU West" },
          { value: "eune", label: "EU Nordic and East" },
          { value: "na", label: "North America" },
          { value: "kr", label: "Korea" },
        ],
        onChange: () => {},
      },
      code: `const [region, setRegion] = React.useState("");

<SelectField
  label="Region"
  required
  placeholder="Choose a region"
  value={region}
  options={[
    { value: "euw", label: "EU West" },
    { value: "eune", label: "EU Nordic and East" },
    { value: "na", label: "North America" },
    { value: "kr", label: "Korea" },
  ]}
  onChange={setRegion}
/>`,
    },
    {
      label: "In error",
      props: {
        label: "Current rank",
        name: "rank",
        placeholder: "Choose a rank",
        error: "Choose your rank to see the matching guides.",
        options: [
          { value: "iron", label: "Iron" },
          { value: "bronze", label: "Bronze" },
          { value: "silver", label: "Silver" },
          { value: "gold", label: "Gold" },
        ],
      },
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The right choice comes first",
        detail:
          "If one option is right for most people, set it as the start value. Otherwise use a placeholder, so nobody submits a choice they did not make.",
      },
    ],
    do: [
      "Sort the options in the order people expect: by lane, by rank, or by name.",
      'For a controlled field with nothing chosen yet, pass value="".',
    ],
    dont: [
      "Don't put two or three options in a select: use ChoiceGroup.",
      "Don't jump to another page on change: people browse the list with the arrow keys.",
    ],
  },
};
