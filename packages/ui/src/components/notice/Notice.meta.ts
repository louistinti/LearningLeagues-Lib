export const meta = {
  name: "Notice",
  category: "feedback",
  useWhen:
    "A message of the product about what just happened or needs attention: settings saved, connection lost, patch out of date. For advice inside a guide use Callout, for one field use its error prop.",
  description:
    "A one or two line message with a tone, an optional action and an optional dismiss button. Screen readers hear it when it appears.",
  stage: "block",
  variants: [
    { variant: "info" },
    { variant: "success" },
    { variant: "warn" },
    { variant: "danger" },
  ],
  examples: [
    {
      label: "Saved",
      props: { tone: "success", title: "Settings saved.", live: "off" },
      code: '<Notice tone="success" title="Settings saved." />',
    },
    {
      label: "An error with a way out",
      props: {
        tone: "danger",
        title: "Your results could not be saved.",
        live: "off",
        onDismiss: () => {},
      },
      children: "Check your connection, then try again.",
      code: `const [failed, setFailed] = React.useState(true);

{failed && (
  <Notice
    tone="danger"
    title="Your results could not be saved."
    action={<Button variant="secondary" onClick={() => setFailed(false)}>Try again</Button>}
    onDismiss={() => setFailed(false)}
  >
    Check your connection, then try again.
  </Notice>
)}`,
    },
    {
      label: "A warning",
      props: { tone: "warn", live: "off" },
      children: "This guide was written for patch 26.11. Two items have changed since.",
      code: '<Notice tone="warn" live="off">This guide was written for patch 26.11. Two items have changed since.</Notice>',
    },
    {
      label: "Information",
      props: { live: "off" },
      children: "Rankings are updated every Monday.",
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "Say what happened, then what to do",
        detail:
          "One short sentence for the fact, one for the next step. The tone only supports the words.",
      },
    ],
    do: [
      'Set live="off" for a message that is already there when the page opens.',
      "Put it next to what it talks about: above the form it answers, at the top of the page for the whole page.",
    ],
    dont: [
      "Don't use it for lesson content: that is Callout.",
      "Don't make an error disappear by itself after a delay.",
    ],
  },
};
