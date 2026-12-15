// AI catalogue generator: everything an agent needs to write product code
// with the library, in one place, from the sources the docs site reads.
// Emits: dist/ll-lib.md, dist/ll-lib.catalog.json, docs/llms.txt and
// packages/ui/src/index.ts.
// Usage: node scripts/generate-catalog.ts [--check]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { buildTokenModel } from "./lib/docs-tokens.ts";
import { jsxSource } from "./lib/docs-html.ts";
import { exampleRunner } from "./lib/example-run.ts";
import { libraryGraph } from "./lib/component-deps.ts";
import {
  CATEGORIES,
  barrel,
  catalogJson,
  catalogMarkdown,
  llmsTxt,
  type CatalogEntry,
} from "./lib/catalog.ts";

const COMPONENTS_DIR = "packages/ui/src/components";
const DOCS_URL = "https://louistinti.github.io/LearningLeagues-Lib";
const RAW_URL = "https://raw.githubusercontent.com/louistinti/LearningLeagues-Lib/main";

const errors: string[] = [];
const { model, errors: tokenErrors } = buildTokenModel(
  JSON.parse(readFileSync("packages/ui/src/tokens/tokens.json", "utf8")),
  readFileSync("packages/ui/src/tokens/tokens.css", "utf8"),
);
errors.push(...tokenErrors);

const entries: CatalogEntry[] = [];
const sources: Record<string, string> = {};
for (const slug of readdirSync(COMPONENTS_DIR).sort()) {
  const dir = join(COMPONENTS_DIR, slug);
  if (!statSync(dir).isDirectory() || !existsSync(join(dir, "contract.json"))) continue;
  const metaFile = readdirSync(dir).find((n) => n.endsWith(".meta.ts"));
  if (!metaFile) continue; // RFC stage: not shippable surface
  const { meta } = await import(pathToFileURL(resolve(dir, metaFile)).href);
  // An agent chooses from these two fields alone, so neither may be missing.
  if (!CATEGORIES.includes(meta.category))
    errors.push(`${slug}: meta.category must be one of ${CATEGORIES.join(", ")}`);
  if (typeof meta.useWhen !== "string" || meta.useWhen.length < 20)
    errors.push(`${slug}: meta.useWhen must say in one sentence when to pick this component`);
  sources[slug] = readFileSync(join(dir, `${meta.name}.tsx`), "utf8");
  entries.push({
    slug,
    meta,
    contract: JSON.parse(readFileSync(join(dir, "contract.json"), "utf8")),
    renderedExamples: [],
    category: meta.category,
    useWhen: meta.useWhen,
    dependencies: [],
  });
}
const names = Object.fromEntries(entries.map((e) => [e.slug, e.meta.name]));
const graph = libraryGraph(names, sources);
for (const e of entries) e.dependencies = (graph.deps[e.slug] ?? []).map((d) => names[d]);

// Every example is code an agent copies, so every example runs here first
// (lib/example-run.ts).
if (!errors.length) {
  const run = exampleRunner(
    COMPONENTS_DIR,
    entries.map((e) => e.slug),
  );
  for (const e of entries)
    for (const x of e.meta.examples)
      try {
        run(jsxSource(e.meta.name, x));
      } catch (err) {
        errors.push(`${e.slug}: example "${x.label}" does not run: ${(err as Error).message}`);
      }
}

if (errors.length) {
  console.error("generate-catalog: FAILED\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

const outputs: Record<string, string> = {
  [join("dist", "ll-lib.md")]: catalogMarkdown(entries, model),
  [join("dist", "ll-lib.catalog.json")]: catalogJson(entries, model),
  [join("docs", "llms.txt")]: llmsTxt(entries, DOCS_URL, RAW_URL),
  [join("packages", "ui", "src", "index.ts")]: barrel(entries),
};

if (process.argv.includes("--check")) {
  const stale = Object.entries(outputs).filter(
    ([path, content]) => !existsSync(path) || readFileSync(path, "utf8") !== content,
  );
  if (stale.length) {
    console.error(
      "generate-catalog --check: DRIFT, stale catalogue. Run: pnpm catalog:build\n" +
        stale.map(([p]) => `  - ${p}`).join("\n"),
    );
    process.exit(1);
  }
  console.log("generate-catalog --check: OK");
} else {
  for (const [path, content] of Object.entries(outputs)) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
    console.log(`generate-catalog: wrote ${path}`);
  }
}
