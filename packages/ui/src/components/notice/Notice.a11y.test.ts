// Run: node --test packages/ui/src/components/notice/Notice.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/notice";

test("an error is an alert, the rest is a status, and live off has no role", async () => {
  for (const [props, role] of [
    [{ tone: "danger" }, "alert"],
    [{ tone: "success" }, "status"],
    [{}, "status"],
    [{ tone: "danger", live: "off" }, null],
  ] as const) {
    const { root, unmount } = await mountComponent(DIR, "Notice", props, "Text");
    assert.equal(root.getAttribute("role"), role);
    await unmount();
  }
});

test("the tone is written in words, not only in colour", async () => {
  const { root, unmount } = await mountComponent(DIR, "Notice", { tone: "warn" }, "Old patch.");
  assert.equal(root.textContent, "Warning: Old patch.");
  assert.equal(root.querySelector("svg")?.getAttribute("aria-hidden"), "true");
  await unmount();
});

test("the close button exists only with onDismiss and calls it", async () => {
  let closed = 0;
  const { window, root, unmount } = await mountComponent(DIR, "Notice", {
    title: "Saved.",
    onDismiss: () => closed++,
  });
  const button = root.querySelector("button") as HTMLButtonElement;
  assert.equal(button.getAttribute("aria-label"), "Dismiss");
  button.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
  assert.equal(closed, 1);
  await unmount();
  const plain = await mountComponent(DIR, "Notice", { title: "Saved." });
  assert.equal(plain.root.querySelector("button"), null);
  await plain.unmount();
});
