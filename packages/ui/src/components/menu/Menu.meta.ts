export const meta = {
  name: "Menu",
  category: "navigation",
  useWhen:
    "A short list that opens from a button, in a header or a toolbar: the role guides, the language. For a choice inside a form, use a select field. For two to four views of one content, use Tabs.",
  description:
    "A button that opens a list. The list holds links, or a choice of which one item is checked. The whole menu works with the keyboard.",
  variants: [{ variant: "start" }, { variant: "end" }],
  examples: [
    {
      label: "Links, one of them the current page",
      props: {
        label: "Roles",
        items: [
          { label: "Top", href: "Top.html" },
          { label: "Jungle", href: "Jungle.html" },
          { label: "Mid", href: "Mid.html" },
          { label: "ADC", href: "ADC.html" },
          { label: "Support", href: "Support.html", current: true },
        ],
      },
    },
    {
      label: "A choice, at the right end of a header",
      props: {
        label: "Language: EN",
        trigger: "EN",
        align: "end",
        value: "en",
        items: [
          { label: "English", value: "en", hint: "EN" },
          { label: "Français", value: "fr", hint: "FR" },
          { label: "Español", value: "es", hint: "ES" },
          { label: "Deutsch", value: "de", hint: "DE" },
        ],
      },
      code: `const [lang, setLang] = React.useState("en");

<Menu
  label={\`Language: \${lang.toUpperCase()}\`}
  trigger={lang.toUpperCase()}
  align="end"
  value={lang}
  onChange={setLang}
  items={[
    { label: "English", value: "en", hint: "EN" },
    { label: "Français", value: "fr", hint: "FR" },
    { label: "Español", value: "es", hint: "ES" },
    { label: "Deutsch", value: "de", hint: "DE" },
  ]}
/>`,
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The label contains the visible words",
        detail:
          "When trigger shows EN, write Language: EN. Voice control users say what they see, and the label is the only name the button has.",
      },
      {
        rule: "Links or a choice, not both",
        detail: "Items with href go to a page. Items with value set something and one is checked.",
      },
    ],
    do: [
      "Mark the link of the page you are on with current.",
      "Use align end when the button sits at the right side of a bar.",
    ],
    dont: [
      "Don't hide the main action of a page in a menu.",
      "Don't use it for more than about ten items.",
    ],
  },
};
