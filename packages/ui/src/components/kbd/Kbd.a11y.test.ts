// Run: node --test packages/ui/src/components/kbd/Kbd.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/kbd";

test("a combination reads as text, one nested kbd per key", async () => {
  const { root, unmount } = await mountComponent(DIR, "Kbd", { keys: ["Ctrl", "Shift", "P"] });
  assert.equal(root.tagName, "KBD");
  assert.equal(root.textContent, "Ctrl + Shift + P");
  assert.equal(root.querySelectorAll("kbd").length, 3);
  await unmount();
});

test("one key has no plus", async () => {
  const { root, unmount } = await mountComponent(DIR, "Kbd", { keys: ["Enter"] });
  assert.equal(root.textContent, "Enter");
  await unmount();
});
