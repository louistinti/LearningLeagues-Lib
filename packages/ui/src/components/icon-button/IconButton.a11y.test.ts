// Run: node --test packages/ui/src/components/icon-button/IconButton.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/icon-button";

test("a button named by its label, with a hidden icon, that fires onClick", async () => {
  let clicks = 0;
  const { window, root, unmount } = await mountComponent(DIR, "IconButton", {
    icon: "close",
    label: "Close",
    onClick: () => clicks++,
  });
  assert.equal(root.tagName, "BUTTON");
  assert.equal(root.getAttribute("type"), "button");
  assert.equal(root.getAttribute("aria-label"), "Close");
  assert.equal(root.querySelector("svg")?.getAttribute("aria-hidden"), "true");
  root.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
  assert.equal(clicks, 1);
  await unmount();
});

test("with href it is a link and carries no button type", async () => {
  const { root, unmount } = await mountComponent(DIR, "IconButton", {
    icon: "arrow-right",
    label: "Next guide",
    href: "Mid.html",
  });
  assert.equal(root.tagName, "A");
  assert.equal(root.getAttribute("href"), "Mid.html");
  assert.equal(root.getAttribute("type"), null);
  await unmount();
});

test("expanded is announced only when given", async () => {
  const open = await mountComponent(DIR, "IconButton", {
    icon: "menu",
    label: "Menu",
    expanded: false,
  });
  assert.equal(open.root.getAttribute("aria-expanded"), "false");
  await open.unmount();
  const plain = await mountComponent(DIR, "IconButton", { icon: "close", label: "Close" });
  assert.equal(plain.root.getAttribute("aria-expanded"), null);
  await plain.unmount();
});
