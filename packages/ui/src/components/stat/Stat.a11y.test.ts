// Run: node --test packages/ui/src/components/stat/Stat.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/stat";

test("the label is read before the number, at both sizes", async () => {
  for (const size of ["md", "lg"]) {
    const { root, unmount } = await mountComponent(DIR, "Stat", {
      label: "Win rate",
      value: "62",
      unit: "%",
      size,
    });
    assert.equal(root.textContent, "Win rate62 %");
    assert.equal(root.firstElementChild?.textContent, "Win rate");
    await unmount();
  }
});

test("a trend is a word and a hidden mark, not only a colour", async () => {
  for (const trend of ["up", "down"]) {
    const { root, unmount } = await mountComponent(DIR, "Stat", {
      label: "Win rate",
      value: "62",
      note: "4.2 vs last patch",
      trend,
    });
    assert.equal(root.lastElementChild?.textContent, `${trend} 4.2 vs last patch`);
    assert.equal(root.querySelector("svg")?.getAttribute("aria-hidden"), "true");
    await unmount();
  }
});

test("a value of 0 is shown, and no note renders no empty line", async () => {
  const { root, unmount } = await mountComponent(DIR, "Stat", { label: "Pentakills", value: 0 });
  assert.equal(root.children.length, 2);
  assert.equal(root.children[1].textContent, "0");
  await unmount();
});
