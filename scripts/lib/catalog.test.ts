import { test } from "node:test";
import assert from "node:assert/strict";
import { barrel, catalogJson, catalogMarkdown, llmsTxt, noEmDash } from "./catalog.ts";
import type { CatalogEntry } from "./catalog.ts";

const entry: CatalogEntry = {
  slug: "stat",
  category: "data-display",
  useWhen: "One number that matters, with its label.",
  dependencies: ["Eyebrow"],
  renderedExamples: [],
  meta: {
    name: "Stat",
    description: "A number — with its label.",
    variants: [],
    examples: [{ label: "Win rate", props: { value: "62" } }],
    guidelines: { golden: [], do: ["Keep it short."], dont: ["Don't stack six."] },
  },
  contract: {
    status: "draft",
    props: { value: { type: '"a" | "b"', note: "shown — large" } },
    a11y: { status: "pending", keyboard: "None." },
  },
};
const model = {
  collections: [
    {
      collection: "Semantic",
      entries: [
        {
          key: "Semantic/fg",
          path: "fg",
          group: "fg",
          type: "color",
          css: "--ll-fg",
          emitted: "x",
        },
      ],
    },
  ],
  roles: [],
  accents: ["ambre"],
};

test("the Markdown catalogue holds the choice table, props, code, rules and tokens", () => {
  const md = catalogMarkdown([entry], model);
  assert.match(md, /\| \[Stat\]\(#stat\) \| One number that matters/);
  assert.match(md, /\| `value` \| `"a" \\\| "b"` \|/); // a pipe in a type must not split the row
  assert.match(md, /<Stat value="62" \/>/);
  assert.match(md, /- Don't: stack six\./);
  assert.match(md, /\*\*Renders:\*\* Eyebrow/);
  assert.match(md, /\| `--ll-fg` \| `x` \|/);
});

test("nothing the catalogue ships carries an em dash (#62)", () => {
  for (const out of [catalogMarkdown([entry], model), catalogJson([entry], model)])
    assert.ok(!out.includes("—"));
  assert.equal(noEmDash("a — b—c"), "a: b-c");
});

test("the JSON catalogue parses and keeps every component", () => {
  const data = JSON.parse(catalogJson([entry], model));
  assert.deepEqual(
    data.components.map((c: { name: string }) => c.name),
    ["Stat"],
  );
  assert.equal(data.components[0].examples[0].code, '<Stat value="62" />');
});

test("llms.txt and the package entry list every component", () => {
  assert.match(
    llmsTxt([entry], "https://d", "https://r"),
    /\(https:\/\/d\/components\/stat\.html\)/,
  );
  assert.match(barrel([entry]), /export \* from "\.\/components\/stat\/index\.ts";/);
});
