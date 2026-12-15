// Run: node --test packages/ui/src/components/bar-chart/BarChart.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/bar-chart";
const heights = (root: Element) =>
  [...root.querySelectorAll("rect")].map((r) => r.getAttribute("height"));
const ticks = (root: Element) =>
  [...root.querySelectorAll(".ll-bar-chart-tick")].map((t) => t.textContent);
const read = (root: Element) => [...root.querySelectorAll("li")].map((li) => li.textContent);

test("the data is a named list, and the whole drawing is hidden", async () => {
  const { root, unmount } = await mountComponent(DIR, "BarChart", {
    label: "KDA per role",
    unit: "KDA",
    data: [
      { label: "Top", value: 1.8 },
      { label: "Sup", value: 9.2 },
    ],
  });
  const list = root.querySelector("ul");
  assert.equal(list?.getAttribute("aria-label"), "KDA per role");
  assert.deepEqual(read(root), ["Top: 1.8 KDA", "Sup: 9.2 KDA"]);
  assert.equal(root.children.length, 2);
  assert.equal(root.children[1].getAttribute("aria-hidden"), "true");
  assert.deepEqual(ticks(root), ["10", "7.5", "5", "2.5", "0"]);
  assert.deepEqual(heights(root), ["18%", "92%"]);
  await unmount();
});

test("zeros, negative and non-finite values draw no bar and keep their number", async () => {
  const { root, unmount } = await mountComponent(DIR, "BarChart", {
    label: "LP",
    data: [
      { label: "A", value: 0 },
      { label: "B", value: -12 },
      { label: "C", value: Number.NaN },
    ],
  });
  assert.deepEqual(heights(root), ["0%", "0%", "0%"]);
  assert.deepEqual(ticks(root), ["1", "0"]);
  assert.deepEqual(read(root).slice(0, 2), ["A: 0", "B: -12"]);
  await unmount();
});

test("a given max is the top, a higher value is clamped, format writes every number", async () => {
  const { root, unmount } = await mountComponent(DIR, "BarChart", {
    label: "Win rate",
    max: 100,
    format: (n: number) => `${n}%`,
    data: [
      { label: "A", value: 50 },
      { label: "B", value: 130 },
    ],
  });
  assert.deepEqual(heights(root), ["50%", "100%"]);
  assert.deepEqual(ticks(root), ["100%", "75%", "50%", "25%", "0%"]);
  assert.deepEqual(read(root), ["A: 50%", "B: 130%"]);
  await unmount();
});

test("no data says so, with the name of the chart", async () => {
  const { root, unmount } = await mountComponent(DIR, "BarChart", { label: "Games", data: [] });
  assert.equal(root.textContent, "Games: No data");
  await unmount();
});

test("a custom format never receives a floating point tail", async () => {
  const { root, unmount } = await mountComponent(DIR, "BarChart", {
    label: "Share",
    data: [
      { label: "A", value: 0.56 },
      { label: "B", value: 0.3 },
    ],
    format: (n: number) => `${n}%`,
  });
  assert.ok(!/\d{6}/.test(root.textContent ?? ""), root.textContent ?? "");
  await unmount();
});
