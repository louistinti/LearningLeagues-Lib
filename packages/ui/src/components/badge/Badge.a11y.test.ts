// Run: node --test packages/ui/src/components/badge/Badge.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/badge";

test("static text in the author's casing: no role, not focusable", async () => {
  const { root, unmount } = await mountComponent(DIR, "Badge", { tone: "success" }, "Win");
  assert.equal(root.tagName, "SPAN");
  assert.equal(root.textContent, "Win");
  assert.equal(root.getAttribute("role"), null);
  assert.equal(root.getAttribute("tabindex"), null);
  await unmount();
});

test("neutral and outline by default", async () => {
  const { root, unmount } = await mountComponent(DIR, "Badge", {}, "Patch 26.X");
  assert.equal(root.className, "ll-badge ll-badge--outline ll-badge--neutral");
  await unmount();
});
