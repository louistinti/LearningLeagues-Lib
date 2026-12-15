import { test } from "node:test";
import assert from "node:assert/strict";
import { barrel, catalogJson, catalogMarkdown, llmsTxt, noEmDash, plain } from "./catalog.ts";
import { exampleRunner, splitExample } from "./example-run.ts";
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

test("the paper trail of a contract stays out of the catalogue", () => {
  assert.equal(
    plain("One size (RFC §7 Q2, Q7), always. Keep (the default) as is."),
    "One size, always. Keep (the default) as is.",
  );
});

test("an example runs as pasted: declarations first, then the JSX", () => {
  assert.deepEqual(splitExample("const a = 1;\n\n<p>{a}</p>"), {
    setup: "const a = 1;\n",
    jsx: "<p>{a}</p>",
  });
  const run = exampleRunner("packages/ui/src/components", ["eyebrow"]);
  assert.match(
    run('const [t] = React.useState("Map");\n\n<Eyebrow>{t}</Eyebrow>'),
    /^<span class="ll-eyebrow[^>]*>Map<\/span>$/,
  );
  assert.throws(() => run("<Eyebrow>{title}</Eyebrow>"), /title is not defined/);
});
