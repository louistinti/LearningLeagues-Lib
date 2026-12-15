// Run: node --test packages/ui/src/components/arrow-link/ArrowLink.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/arrow-link";

test("a same-tab link named by its words, arrow after them and hidden", async () => {
  let clicks = 0;
  const { window, root, unmount } = await mountComponent(
    DIR,
    "ArrowLink",
    { href: "Mid.html", onClick: () => clicks++ },
    "Mid guide",
  );
  assert.equal(root.tagName, "A");
  assert.equal(root.getAttribute("href"), "Mid.html");
  assert.equal(root.getAttribute("target"), null);
  assert.equal(root.getAttribute("rel"), null);
  assert.equal(root.textContent, "Mid guide");
  assert.equal(root.lastElementChild?.getAttribute("aria-hidden"), "true");
  root.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(clicks, 1);
  await unmount();
});

test("back puts the arrow before the words", async () => {
  const { root, unmount } = await mountComponent(
    DIR,
    "ArrowLink",
    { href: "index.html", direction: "back" },
    "Home",
  );
  assert.equal(root.firstElementChild?.tagName.toLowerCase(), "svg");
  assert.equal(root.querySelectorAll("svg").length, 1);
  await unmount();
});

test("external opens a new tab safely and says so in its name", async () => {
  const { root, unmount } = await mountComponent(
    DIR,
    "ArrowLink",
    { href: "https://example.com", external: true },
    "Patch notes",
  );
  assert.equal(root.getAttribute("target"), "_blank");
  assert.equal(root.getAttribute("rel"), "noopener noreferrer");
  assert.equal(root.textContent, "Patch notes (opens in a new tab)");
  await unmount();
});
