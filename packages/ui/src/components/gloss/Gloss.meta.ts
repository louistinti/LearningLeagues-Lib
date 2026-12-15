export const meta = {
  name: "Gloss",
  category: "typography",
  useWhen:
    "A game term in a sentence that a new player may not know, at its first mention. For an explanation longer than two sentences use Callout, or link to the glossary.",
  description:
    "A term with a dotted underline that opens a small bubble with its definition, by mouse, keyboard or touch. It takes the typography of the sentence around it.",
  variants: [],
  examples: [
    {
      label: "Short form, with its full name",
      props: {
        term: "Creep Score",
        definition: "The number of minions you last-hit for gold.",
      },
      children: "CS",
    },
    {
      label: "Another form of the word",
      props: {
        term: "Kiting",
        definition:
          "Attacking, then moving between each attack, so you deal damage without standing still.",
      },
      children: "kite",
    },
    {
      label: "Definition only",
      props: { definition: "Holding the wave near your tower so it never pushes." },
      children: "freeze",
    },
  ],
  guidelines: {
    golden: [
      {
        rule: "First mention only",
        detail: "Mark a term once per page. Underlining every mention makes the text hard to read.",
      },
      {
        rule: "The sentence stands without it",
        detail: "The bubble helps a new player. Never hide there something everyone needs.",
      },
      {
        rule: "The glossary belongs to the product",
        detail:
          "The product looks the term up and passes its definition. The library holds no data.",
      },
    ],
    do: [
      "Write it in the sentence, around the term: Aim for 80 <Gloss>CS</Gloss> by minute ten.",
      "Pass term when the sentence uses a short or inflected form.",
      "Keep the definition to one or two short sentences, with no link or button.",
    ],
    dont: [
      "Don't put it inside a link, a button or a heading.",
      "Don't put blocks such as paragraphs or lists in the definition: it has to fit in a sentence.",
      "Don't use it for the help text of a form.",
    ],
  },
};
