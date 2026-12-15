// Run: node --test packages/ui/src/components/letter-nav/LetterNav.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/letter-nav";

test("a named nav of links whose names say what they do", async () => {
  const { root, unmount } = await mountComponent(DIR, "LetterNav", {
    items: [
      { label: "A", href: "#letter-a" },
      { label: "B", href: "#letter-b" },
    ],
  });
  assert.equal(root.tagName, "NAV");
  assert.equal(root.getAttribute("aria-label"), "Jump to a letter");
  const links = [...root.querySelectorAll("li > a")];
  assert.deepEqual(
    links.map((a) => [a.textContent, a.getAttribute("href"), a.getAttribute("aria-label")]),
    [
      ["A", "#letter-a", "Jump to A"],
      ["B", "#letter-b", "Jump to B"],
    ],
  );
  await unmount();
});

test("a letter without href is shown and is not a link", async () => {
  const { root, unmount } = await mountComponent(DIR, "LetterNav", {
    items: [{ label: "A", href: "#letter-a" }, { label: "Q" }],
  });
  const items = [...root.querySelectorAll("li")];
  assert.equal(items[1].textContent, "Q");
  assert.equal(items[1].querySelector("a, [tabindex]"), null);
  await unmount();
});
