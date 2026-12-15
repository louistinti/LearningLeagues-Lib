// Run: node --test packages/ui/src/components/line-chart/LineChart.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/line-chart";
const series = (...values: number[]) => values.map((value, i) => ({ label: `M${i + 1}`, value }));
const texts = (root: Element, selector: string) =>
  [...root.querySelectorAll(selector)].map((el) => el.textContent);
const line = (root: Element) => root.querySelector("polyline")?.getAttribute("points");
const mount = (props: Record<string, unknown>) =>
  mountComponent(DIR, "LineChart", { label: "LP", ...props });

test("every point is in a named list, and the whole drawing is hidden", async () => {
  const { root, unmount } = await mount({ data: series(20, 40, 80), min: 0, max: 80 });
  assert.equal(root.querySelector("ul")?.getAttribute("aria-label"), "LP");
  assert.deepEqual(texts(root, "li"), ["M1: 20", "M2: 40", "M3: 80"]);
  assert.equal(root.children.length, 2);
  assert.equal(root.children[1].getAttribute("aria-hidden"), "true");
  assert.equal(line(root), "0,75 50,50 100,0");
  assert.deepEqual(texts(root, ".ll-line-chart-tick"), ["80", "40", "0"]);
  assert.deepEqual(texts(root, ".ll-line-chart-value"), ["80"]);
  await unmount();
});

test("without bounds the scale is round numbers around the data", async () => {
  for (const [values, expected] of [
    [
      [20, 35, 70],
      ["80", "60", "40", "20"],
    ],
    [
      [-12, 18],
      ["20", "10", "0", "-10", "-20"],
    ],
  ] as const) {
    const { root, unmount } = await mount({ data: series(...values) });
    assert.deepEqual(texts(root, ".ll-line-chart-tick"), expected);
    await unmount();
  }
});

test("a flat series, zeros included, stays inside the plot", async () => {
  for (const value of [0, 50, -3]) {
    const { root, unmount } = await mount({ data: series(value, value) });
    const ys = (line(root) ?? "").split(" ").map((p) => Number(p.split(",")[1]));
    assert.equal(ys[0], ys[1], `value ${value}`);
    assert.ok(ys[0] >= 0 && ys[0] <= 100, `value ${value}: ${ys[0]}`);
    await unmount();
  }
});

test("one point is drawn without a line, with one label", async () => {
  const { root, unmount } = await mount({ data: series(40) });
  assert.equal(line(root), undefined);
  assert.equal(root.querySelectorAll("circle").length, 1);
  assert.equal(root.querySelector("circle")?.getAttribute("cx"), "50%");
  assert.deepEqual(texts(root, ".ll-line-chart-label"), ["M1"]);
  await unmount();
});

test("bounds that exclude the data clamp it, and a min equal to max still draws", async () => {
  for (const bounds of [{ min: 10, max: 30 }, { min: 50 }, { max: 5 }, { min: 20, max: 20 }]) {
    const { root, unmount } = await mount({ data: series(0, 20, 40), ...bounds });
    for (const point of (line(root) ?? "").split(" ")) {
      const y = Number(point.split(",")[1]);
      assert.ok(y >= 0 && y <= 100, `${JSON.stringify(bounds)}: ${point}`);
    }
    await unmount();
  }
});

test("the axis shows first, middle and last, and drops the middle when they are long", async () => {
  const short = await mount({ data: series(1, 2, 3, 4, 5) });
  assert.deepEqual(texts(short.root, ".ll-line-chart-label"), ["M1", "M3", "M5"]);
  await short.unmount();
  const long = await mount({
    data: series(1, 2, 3).map((d) => ({ ...d, label: `Week ${d.label} of 2026` })),
  });
  assert.deepEqual(texts(long.root, ".ll-line-chart-label"), [
    "Week M1 of 2026",
    "Week M3 of 2026",
  ]);
  await long.unmount();
});

test("no data says so, with the name of the chart", async () => {
  for (const data of [[], series(Number.NaN)]) {
    const { root, unmount } = await mount({ data });
    assert.equal(root.textContent, "LP: No data");
    await unmount();
  }
});

test("a custom format never receives a floating point tail", async () => {
  const { root, unmount } = await mountComponent(DIR, "LineChart", {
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
