// Run: node --test packages/ui/src/components/pull-quote/PullQuote.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/pull-quote";

test("a figure ties the quote to its source", async () => {
  const { root, unmount } = await mountComponent(DIR, "PullQuote", { source: "A guide" }, "Ward.");
  assert.equal(root.tagName, "FIGURE");
  assert.equal(root.querySelector("blockquote")?.textContent, "Ward.");
  assert.equal(root.querySelector("figcaption")?.textContent, "A guide");
  await unmount();
});

test("without a source there is no empty caption", async () => {
  const { root, unmount } = await mountComponent(DIR, "PullQuote", {}, "Ward.");
  assert.equal(root.querySelector("figcaption"), null);
  await unmount();
});
