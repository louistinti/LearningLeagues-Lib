import React from "react";

const noop = () => {};

export const meta = {
  name: "Dialog",
  category: "layout",
  useWhen:
    "Something that needs the reader's whole attention before they go back to the page: a detail view, a confirmation, a short form. For content that can stay in the page use Card, for one term use Gloss.",
  description:
    "A modal window, or a panel docked to the right edge. It takes the focus, keeps it, and gives it back on close. The page behind cannot be scrolled or reached.",
  variants: [{ variant: "center" }, { variant: "side" }],
  stage: "block",
  examples: [
    {
      label: "Window with actions",
      props: {
        open: true,
        onClose: noop,
        eyebrow: "Role quiz",
        title: "Start again?",
        // Button's own markup, without an address: a static preview.
        footer: [
          React.createElement(
            "a",
            { key: "no", className: "ll-button ll-button--secondary" },
            "Keep my answers",
          ),
          React.createElement(
            "a",
            { key: "yes", className: "ll-button ll-button--primary" },
            "Start again",
          ),
        ],
      },
      children: "Your seven answers will be erased. The last result stays in your history.",
      code: `const [asking, setAsking] = React.useState(false);

<Button variant="secondary" onClick={() => setAsking(true)}>Retake the quiz</Button>
<Dialog
  open={asking}
  onClose={() => setAsking(false)}
  eyebrow="Role quiz"
  title="Start again?"
  footer={
    <>
      <Button variant="secondary" onClick={() => setAsking(false)}>Keep my answers</Button>
      <Button onClick={() => setAsking(false)}>Start again</Button>
    </>
  }
>
  Your seven answers will be erased. The last result stays in your history.
</Dialog>`,
    },
    {
      label: "Side panel",
      props: {
        open: true,
        onClose: noop,
        placement: "side",
        eyebrow: "Primary skill",
        title: "Wave control",
      },
      children: "Decide where the minions meet, and you decide who gets to leave the lane.",
      code: `const [open, setOpen] = React.useState(false);

<Button variant="secondary" onClick={() => setOpen(true)}>Read about wave control</Button>
<Dialog
  open={open}
  onClose={() => setOpen(false)}
  placement="side"
  eyebrow="Primary skill"
  title="Wave control"
>
  Decide where the minions meet, and you decide who gets to leave the lane.
</Dialog>`,
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "The parent holds the state",
        detail:
          "Render it with open and set open to false in onClose. Escape, the close button and a press outside all call onClose.",
      },
      {
        rule: "The focus comes back by itself",
        detail:
          "The Dialog remembers what had the focus when it opened and returns there. Write no focus code in the page.",
      },
      {
        rule: "A title that says what this is",
        detail:
          "The title names the window for screen readers. A question works well for a choice.",
      },
    ],
    do: [
      "Use center for a choice or a detail view, side for details that follow a selection in the page.",
      "Put the actions in footer: it stays visible while the body scrolls.",
      "Give autoFocus to the first field when the dialog holds a form.",
    ],
    dont: [
      "Don't open a dialog from a dialog.",
      "Don't open one on page load: it needs a press from the reader.",
      "Don't use it for a message that needs no answer.",
    ],
  },
};
