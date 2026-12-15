// The library's catalogue for AI agents writing product code: one Markdown
// file to read and one JSON file to query, both derived from the component
// contracts and the token artefacts, never hand-listed. Pure rendering;
// scripts/generate-catalog.ts does the I/O. Locked by catalog.test.ts
// (gate 10). The output ships in dist/, so it carries no em dash (#62).
import { jsxSource, type ComponentDoc } from "./docs-html.ts";
import type { TokenEntry, TokenModel } from "./docs-tokens.ts";

export const CATEGORIES = [
  "action",
  "navigation",
  "input",
  "layout",
  "feedback",
  "data-display",
  "typography",
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface CatalogEntry extends ComponentDoc {
  category: Category;
  useWhen: string;
  dependencies: string[]; // component names this one renders
}

/** No em dash leaves in the dist: a spaced one becomes a colon or a comma. */
export const noEmDash = (s: string): string => s.replace(/\s+—\s+/g, ": ").replace(/—/g, "-");

/**
 * Contract prose without its paper trail: "(RFC §7 Q2)" means nothing to a
 * reader who only has this file. The citations stay in the contracts.
 */
export const plain = (s: string): string =>
  noEmDash(s)
    .replace(/\s*\((?:[^()]|\([^()]*\))*(?:§|\bRFC\b|\bQ\d)(?:[^()]|\([^()]*\))*\)/g, "")
    .replace(/,?\s*(?:RFC\s+)?§[\d.]+(?:\s+Q\d+(?:,\s*Q\d+)*)?/g, "")
    .replace(/\s+([.,;:])/g, "$1")
    .trim();

const cell = (s: string): string =>
  plain(s)
    .replace(/\|/g, "\\|")
    .replace(/\s*\n\s*/g, " ");

const RULES = [
  "Render a library component whenever one covers the need. Never rebuild its markup or its CSS in the product.",
  "If no component covers the need, say so and compose existing ones inside product layout. Never fork a component or target its `ll-*` classes from product CSS.",
  "Every colour, space, font and layer comes from a `--ll-*` token. Never write a hex colour or a pixel size that a token already holds.",
  "The library ships no margin: the product places components with its own layout elements and the `--ll-s-*` ladder.",
  "One dark palette, no light mode. The accent changes with `data-accent` (ambre, bleu, rouge, violet, jade) or `data-role` (top, jungle, mid, adc, support) on any element; its subtree follows.",
  "Square corners everywhere: no border-radius, no drop shadow, no gradient.",
  "Visible copy never uses an em dash. Use a period or a colon.",
  "Uppercase labels are CSS: write the source text in normal case so screen readers read words.",
];

const USAGE = `### A page without a build step

The vendored files are \`lib/ll-lib.css\` and \`lib/ll-lib.jsx\`. The library adds one global, \`LL\`. Serve the folder over HTTP: Babel cannot load a script from a \`file://\` address.

\`\`\`html
<!doctype html>
<html lang="en" data-role="jungle">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page title</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,500;1,500&family=Inter:wght@400;600&family=JetBrains+Mono:wght@400;600&display=swap">
<link rel="stylesheet" href="lib/ll-lib.css">
<link rel="stylesheet" href="page.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js"></script>
</head>
<body>
<div id="root"></div>
<script type="text/babel" src="lib/ll-lib.jsx"></script>
<script type="text/babel" src="page.jsx"></script>
</body>
</html>
\`\`\`

\`\`\`jsx
function Page() {
  return <LL.Button href="Quiz.html">Start the quiz</LL.Button>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<Page />);
\`\`\`

### A React build

\`\`\`tsx
import { Button } from "@learningleagues/ui";
\`\`\`

### What the page provides

The library ships no reset, loads no font and paints no page. Start \`page.css\` with this:

\`\`\`css
*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--ll-bg);
  color: var(--ll-fg);
  font-family: var(--ll-type-body-family);
  font-size: var(--ll-type-body-size);
  line-height: var(--ll-type-body-line-height);
}
\`\`\`

- The top bar, the footer, the page width, the grid and the space between blocks belong to the page.
- A hero title is the page's own \`h1\`: the \`--ll-type-display-*\` tokens on wide screens, \`--ll-type-h1-italic-*\` with \`font-style: normal\` on phones.
- Put \`data-role\` or \`data-accent\` on \`<html>\` for a whole page, or on any element for its subtree.
- The one breakpoint is 768px. CSS cannot read a variable in a media query, so write the number: \`@media (width <= 768px)\`.
- With a sticky header, give every section that is the target of a link \`scroll-margin-top: calc(var(--ll-nav-h) + var(--ll-s-2))\`.
- \`--ll-accent-soft\` is gold whatever the accent: use it only on an ambre page.

### Reading the examples

They use the bare component name: write \`LL.Button\` in a page without a build step. When one starts with \`const\` lines, those go inside your component and the rest is what it returns.`;

export function catalogMarkdown(entries: CatalogEntry[], model: TokenModel): string {
  const out: string[] = [
    "<!-- GENERATED by `pnpm catalog:build` (scripts/generate-catalog.ts) from the component contracts and tokens.json. Do not edit. -->",
    "# LearningLeagues component library",
    "",
    `${entries.length} components and ${model.collections.reduce((n, c) => n + c.entries.length, 0)} tokens. Read the rules, pick a component in the table, then read its section.`,
    "",
    "## Rules",
    "",
    ...RULES.map((r, i) => `${i + 1}. ${r}`),
    "",
    "## Loading the library",
    "",
    USAGE,
    "",
    "## Pick a component",
    "",
  ];
  for (const category of CATEGORIES) {
    const group = entries.filter((e) => e.category === category);
    if (group.length === 0) continue;
    out.push(`### ${category}`, "", "| Component | Use it for | Status |", "| --- | --- | --- |");
    for (const e of group)
      out.push(
        `| [${e.meta.name}](#${e.meta.name.toLowerCase()}) | ${cell(e.useWhen)} | ${e.contract.status} |`,
      );
    out.push("");
  }
  out.push("## Components", "");
  for (const e of entries) {
    out.push(`### ${e.meta.name}`, "", plain(e.meta.description), "");
    out.push(`**Use it for:** ${noEmDash(e.useWhen)}`, "");
    if (e.dependencies.length) out.push(`**Renders:** ${e.dependencies.join(", ")}`, "");
    const props = Object.entries(e.contract.props ?? {});
    if (props.length) {
      out.push("| Prop | Type | Default | Required | Note |", "| --- | --- | --- | --- | --- |");
      for (const [name, p] of props)
        out.push(
          `| \`${name}\` | \`${cell(p.type)}\` | ${p.default !== undefined ? `\`${cell(p.default)}\`` : ""} | ${p.optional || p.default !== undefined ? "no" : "yes"} | ${cell(p.note ?? "")} |`,
        );
      out.push("");
    }
    out.push("```jsx");
    for (const x of e.meta.examples)
      out.push(`// ${noEmDash(x.label)}`, noEmDash(jsxSource(e.meta.name, x)));
    out.push("```", "");
    const g = e.meta.guidelines;
    if (g) {
      for (const d of g.do) out.push(`- Do: ${plain(d)}`);
      for (const d of g.dont) out.push(`- Don't: ${plain(d.replace(/^Don't\s+/i, ""))}`);
      out.push("");
    }
    if (e.contract.a11y.keyboard) out.push(`Keyboard: ${plain(e.contract.a11y.keyboard)}`, "");
  }
  out.push("## Accents", "", "| `data-role` | Same as `data-accent` |", "| --- | --- |");
  for (const r of model.roles) out.push(`| ${r.role} | ${r.accent} |`);
  out.push("");
  out.push("## Tokens", "");
  for (const c of model.collections) {
    out.push(`### ${c.collection}`, "", "| Token | Value |", "| --- | --- |");
    for (const t of c.entries) out.push(`| \`${t.css}\` | \`${cell(t.emitted)}\` |`);
    out.push("");
  }
  return (
    out
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trimEnd() + "\n"
  );
}

export function catalogJson(entries: CatalogEntry[], model: TokenModel): string {
  const token = (t: TokenEntry) => ({ name: t.css, path: t.key, type: t.type, value: t.emitted });
  const data = {
    $generated: "pnpm catalog:build (scripts/generate-catalog.ts). Do not edit.",
    rules: RULES,
    components: entries.map((e) => ({
      name: e.meta.name,
      category: e.category,
      status: e.contract.status,
      description: e.meta.description,
      useWhen: e.useWhen,
      renders: e.dependencies,
      props: e.contract.props ?? {},
      examples: e.meta.examples.map((x) => ({
        label: x.label,
        code: jsxSource(e.meta.name, x),
      })),
      do: e.meta.guidelines?.do ?? [],
      dont: e.meta.guidelines?.dont ?? [],
      keyboard: e.contract.a11y.keyboard ?? "",
    })),
    tokens: model.collections.flatMap((c) => c.entries.map(token)),
    accents: model.accents,
    roles: model.roles,
  };
  return noEmDash(JSON.stringify(data, null, 2)) + "\n";
}

/** The short index served next to the docs site (llms.txt convention). */
export function llmsTxt(entries: CatalogEntry[], docsUrl: string, rawUrl: string): string {
  return (
    [
      "# LearningLeagues component library",
      "",
      `> ${entries.length} React components and their design tokens for LearningLeagues. One dark theme, five accents, square corners.`,
      "",
      "## Read first",
      "",
      `- [Full catalogue](${rawUrl}/dist/ll-lib.md): rules, every component with props and examples, every token`,
      `- [Catalogue as JSON](${rawUrl}/dist/ll-lib.catalog.json): the same content, structured`,
      "",
      "## Components",
      "",
      ...entries.map(
        (e) => `- [${e.meta.name}](${docsUrl}/components/${e.slug}.html): ${noEmDash(e.useWhen)}`,
      ),
    ].join("\n") + "\n"
  );
}

/** The package entry: one line per implemented component. */
export function barrel(entries: CatalogEntry[]): string {
  return (
    "// GENERATED by `pnpm catalog:build` (scripts/generate-catalog.ts). Do not edit.\n" +
    entries.map((e) => `export * from "./components/${e.slug}/index.ts";`).join("\n") +
    "\n"
  );
}
