// Run: node --test packages/ui/src/components/breadcrumb/Breadcrumb.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/breadcrumb";

test("a named nav whose last item is the current page, never a link", async () => {
  const { root, unmount } = await mountComponent(DIR, "Breadcrumb", {
    items: [
      { label: "Home", href: "index.html" },
      { label: "Roles" },
      { label: "Mid", href: "Mid.html" },
    ],
  });
  assert.equal(root.tagName, "NAV");
  assert.equal(root.getAttribute("aria-label"), "Breadcrumb");
  assert.deepEqual(
    [...root.querySelectorAll("ol > li")].map((li) => li.textContent),
    ["Home", "Roles", "Mid"],
  );
  assert.deepEqual(
    [...root.querySelectorAll("a")].map((a) => a.getAttribute("href")),
    ["index.html"],
  );
  const current = root.querySelectorAll("[aria-current]");
  assert.equal(current.length, 1);
  assert.equal(current[0].textContent, "Mid");
  assert.equal(current[0].getAttribute("aria-current"), "page");
  await unmount();
});

test("separators sit between the items and are hidden", async () => {
  const { root, unmount } = await mountComponent(DIR, "Breadcrumb", {
    label: "You are here",
    items: [{ label: "Home", href: "index.html" }, { label: "Glossary" }],
  });
  assert.equal(root.getAttribute("aria-label"), "You are here");
  const marks = root.querySelectorAll("svg");
  assert.equal(marks.length, 1);
  assert.equal(marks[0].getAttribute("aria-hidden"), "true");
  await unmount();
});
