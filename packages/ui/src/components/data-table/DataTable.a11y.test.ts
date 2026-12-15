// Run: node --test packages/ui/src/components/data-table/DataTable.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { act } from "react";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/data-table";
const props = {
  caption: "Weekly ladder",
  columns: [
    { key: "rank", label: "#", mono: true },
    { key: "player", label: "Player", rowHeader: true },
    { key: "lp", label: "LP", mono: true, align: "end" },
  ],
  rows: [
    { id: "a", cells: { rank: "01", player: "PoroWisdom", lp: 287 } },
    { id: "b", cells: { rank: "02", player: "Lumi", lp: 0 }, highlight: true },
  ],
};

test("a native table, named once, with column and row headers", async () => {
  const { root, unmount } = await mountComponent(DIR, "DataTable", props);
  assert.equal(root.querySelector("table")?.caption?.textContent, "Weekly ladder");
  const copy = root.querySelector(".ll-data-table-head > span");
  assert.equal(copy?.textContent, "Weekly ladder");
  assert.equal(copy?.getAttribute("aria-hidden"), "true");
  assert.deepEqual(
    [...root.querySelectorAll('th[scope="col"]')].map((th) => th.textContent),
    ["#", "Player", "LP"],
  );
  assert.equal(root.querySelectorAll('tbody th[scope="row"]').length, 2);
  await unmount();
});

test("the highlighted row says so in text, in the row header or in the first cell", async () => {
  const named = await mountComponent(DIR, "DataTable", props);
  const own = named.root.querySelectorAll("tbody tr")[1];
  assert.equal(own.querySelector("th")?.textContent, "Lumi · You");
  assert.equal(own.lastElementChild?.textContent, "0");
  await named.unmount();

  const plain = await mountComponent(DIR, "DataTable", {
    ...props,
    columns: props.columns.map((c) => ({ ...c, rowHeader: false })),
  });
  const cells = plain.root.querySelectorAll("tbody tr")[1].children;
  assert.equal(cells[0].textContent, "02 · You");
  assert.equal(cells[1].textContent, "Lumi");
  await plain.unmount();
});

test("hideCaption without a note drops the line and keeps the name", async () => {
  const { root, unmount } = await mountComponent(DIR, "DataTable", {
    ...props,
    hideCaption: true,
  });
  assert.equal(root.querySelector(".ll-data-table-head"), null);
  assert.equal(root.querySelector("table")?.caption?.textContent, "Weekly ladder");
  await unmount();
});

// jsdom has no layout: the two widths are given and the observer is a stub.
test("the frame is a named tab stop only while the table overflows", async () => {
  let width = 500;
  let notify = () => {};
  const g = globalThis as Record<string, unknown>;
  g.ResizeObserver = class {
    constructor(callback: () => void) {
      notify = callback;
    }
    observe() {}
    disconnect() {}
  };
  try {
    const { window, root, unmount } = await mountComponent(DIR, "DataTable", props);
    const frame = root.querySelector(".ll-data-table-scroll") as Element;
    const state = () => ["tabindex", "role", "aria-label"].map((a) => frame.getAttribute(a));
    assert.deepEqual(state(), [null, null, null]);

    Object.defineProperty(window.Element.prototype, "scrollWidth", { get: () => width });
    Object.defineProperty(window.Element.prototype, "clientWidth", { get: () => 300 });
    await act(async () => notify());
    assert.deepEqual(state(), ["0", "region", "Weekly ladder"]);

    width = 300;
    await act(async () => notify());
    assert.deepEqual(state(), [null, null, null]);
    await unmount();
  } finally {
    delete g.ResizeObserver;
  }
});

test("stacked rows keep the table roles, and the repeated labels are for the eye only", async () => {
  const { root, unmount } = await mountComponent(DIR, "DataTable", {
    caption: "Matchups",
    stacked: true,
    columns: [
      { key: "name", label: "Matchup", rowHeader: true },
      { key: "win", label: "You win if" },
    ],
    rows: [{ id: "1", cells: { name: "Blitzcrank", win: "You stay behind minions." } }],
  });
  assert.equal(root.querySelector("table")?.getAttribute("role"), "table");
  assert.equal(root.querySelector("td")?.getAttribute("role"), "cell");
  assert.equal(root.querySelector("tbody th")?.getAttribute("role"), "rowheader");
  const label = root.querySelector("td .ll-data-table-label");
  assert.equal(label?.textContent, "You win if");
  assert.equal(label?.getAttribute("aria-hidden"), "true");
  await unmount();
});
