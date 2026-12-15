// Run: node --test packages/ui/src/components/icon/Icon.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/icon";

test("without a label the icon is hidden and has no role", async () => {
  const { root, unmount } = await mountComponent(DIR, "Icon", { name: "check" });
  assert.equal(root.getAttribute("aria-hidden"), "true");
  assert.equal(root.getAttribute("role"), null);
  await unmount();
});

test("with a label the icon is an image with that name", async () => {
  const { root, unmount } = await mountComponent(DIR, "Icon", { name: "crown", label: "Rank 1" });
  assert.equal(root.getAttribute("role"), "img");
  assert.equal(root.getAttribute("aria-label"), "Rank 1");
  assert.equal(root.getAttribute("aria-hidden"), null);
  await unmount();
});
