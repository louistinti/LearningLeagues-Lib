// Run: node --test packages/ui/src/components/ranked-list/RankedList.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/ranked-list";
const items = [
  { id: "support", label: "Support", value: 14, valueText: "14 pts" },
  { id: "mid", label: "Mid", value: 7, valueText: "7 pts" },
  { id: "top", label: "Top", value: 0, valueText: "0 pts" },
];
const widths = (root: Element) =>
  [...root.querySelectorAll("rect")].map((r) => r.getAttribute("width"));

test("a named ordered list whose rows read position, label and value", async () => {
  const { root, unmount } = await mountComponent(DIR, "RankedList", {
    label: "Your roles",
    items,
    max: 14,
  });
  const list = root.querySelector("ol");
  assert.equal(list?.getAttribute("role"), "list");
  assert.equal(list?.getAttribute("aria-label"), "Your roles");
  assert.deepEqual(
    [...root.querySelectorAll("li")].map((li) => li.textContent),
    ["01 Support 14 pts", "02 Mid 7 pts", "03 Top 0 pts"],
  );
  for (const svg of root.querySelectorAll("svg"))
    assert.equal(svg.getAttribute("aria-hidden"), "true");
  assert.deepEqual(widths(root), ["100%", "50%", "0%"]);
  await unmount();
});

test("bars are clamped, and a max of 0 draws empty bars", async () => {
  const props = {
    label: "Your roles",
    items: [
      { ...items[0], value: 30 },
      { ...items[1], value: -3 },
      { ...items[2], value: Number.NaN },
    ],
  };
  for (const [max, expected] of [
    [10, ["100%", "0%", "0%"]],
    [0, ["0%", "0%", "0%"]],
  ] as const) {
    const { root, unmount } = await mountComponent(DIR, "RankedList", { ...props, max });
    assert.deepEqual(widths(root), expected);
    await unmount();
  }
});

test("only the first row is marked, and only when asked", async () => {
  for (const [highlightFirst, marked] of [
    [true, 1],
    [false, 0],
  ] as const) {
    const { root, unmount } = await mountComponent(DIR, "RankedList", {
      label: "Your roles",
      items,
      max: 14,
      highlightFirst,
    });
    assert.equal(root.querySelectorAll(".ll-ranked-list-item--first").length, marked);
    await unmount();
  }
});
