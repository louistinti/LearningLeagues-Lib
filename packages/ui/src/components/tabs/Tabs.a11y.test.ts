// Run: node --test packages/ui/src/components/tabs/Tabs.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/tabs";
const items = [
  { id: "a", label: "Enchanter", tag: "01", panel: "Panel A" },
  { id: "b", label: "Engage", tag: "02", panel: "Panel B" },
  { id: "c", label: "Poke", tag: "03", panel: "Panel C" },
];

const tabsOf = (m: Mounted) => [...m.root.querySelectorAll<HTMLElement>("[role=tab]")];
const state = (m: Mounted) => ({
  selected: tabsOf(m).map((t) => t.getAttribute("aria-selected")),
  inOrder: tabsOf(m).map((t) => t.tabIndex),
  shown: [...m.root.querySelectorAll<HTMLElement>("[role=tabpanel]")]
    .filter((p) => !p.hidden)
    .map((p) => p.textContent),
});
const only = (i: number) => ({
  selected: [0, 1, 2].map((n) => String(n === i)),
  inOrder: [0, 1, 2].map((n) => (n === i ? 0 : -1)),
  shown: [items[i].panel],
});
const press = async (m: Mounted, key: string, init: KeyboardEventInit = {}) => {
  const event = new m.window.KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...init,
  });
  await React.act(async () => {
    m.window.document.activeElement!.dispatchEvent(event);
  });
  return event;
};

test("tabs and panels name and control each other", async () => {
  const m = await mountComponent(DIR, "Tabs", { label: "Archetype", items });
  assert.equal(m.root.querySelector("[role=tablist]")?.getAttribute("aria-label"), "Archetype");
  for (const tab of tabsOf(m)) {
    const panel = m.window.document.getElementById(tab.getAttribute("aria-controls")!);
    assert.equal(panel?.getAttribute("role"), "tabpanel");
    assert.equal(panel?.getAttribute("aria-labelledby"), tab.id);
    assert.equal(panel?.tabIndex, 0);
  }
  assert.deepEqual(state(m), only(0));
  await m.unmount();
});

test("the arrows wrap, Home and End jump, focus and panel follow", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "Tabs", {
    label: "Archetype",
    items,
    onChange: (id: string) => seen.push(id),
  });
  tabsOf(m)[0].focus();
  for (const [key, index] of [
    ["ArrowLeft", 2],
    ["ArrowRight", 0],
    ["ArrowRight", 1],
    ["End", 2],
    ["Home", 0],
  ] as const) {
    const event = await press(m, key);
    assert.equal(event.defaultPrevented, true);
    assert.deepEqual(state(m), only(index), key);
    assert.equal(m.window.document.activeElement, tabsOf(m)[index], key);
  }
  assert.deepEqual(seen, ["c", "a", "b", "c", "a"]);
  await m.unmount();
});

test("browser shortcuts and the vertical arrows of a row are left alone", async () => {
  const m = await mountComponent(DIR, "Tabs", { label: "Archetype", items });
  tabsOf(m)[0].focus();
  assert.equal((await press(m, "ArrowLeft", { altKey: true })).defaultPrevented, false);
  assert.equal((await press(m, "ArrowDown")).defaultPrevented, false);
  assert.deepEqual(state(m), only(0));
  await m.unmount();
});

test("Up and Down move through a stacked strip", async () => {
  const m = await mountComponent(DIR, "Tabs", { label: "Archetype", items });
  tabsOf(m).forEach((t, i) => Object.defineProperty(t, "offsetTop", { value: i * 50 }));
  tabsOf(m)[0].focus();
  await press(m, "ArrowDown");
  assert.deepEqual(state(m), only(1));
  await press(m, "ArrowUp");
  assert.deepEqual(state(m), only(0));
  await m.unmount();
});

test("a click opens a tab, and the open tab does not report a change", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "Tabs", {
    label: "Archetype",
    items,
    defaultValue: "b",
    onChange: (id: string) => seen.push(id),
  });
  assert.deepEqual(state(m), only(1));
  await React.act(async () => tabsOf(m)[1].click());
  await React.act(async () => tabsOf(m)[2].click());
  assert.deepEqual(state(m), only(2));
  assert.deepEqual(seen, ["c"]);
  await m.unmount();
});

test("controlled, the page decides; an unknown value opens the first tab", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "Tabs", {
    label: "Archetype",
    items,
    value: "b",
    onChange: (id: string) => seen.push(id),
  });
  await React.act(async () => tabsOf(m)[0].click());
  assert.deepEqual(seen, ["a"]);
  assert.deepEqual(state(m), only(1));
  await m.unmount();

  const unknown = await mountComponent(DIR, "Tabs", { label: "Archetype", items, value: "zzz" });
  assert.deepEqual(state(unknown), only(0));
  await unknown.unmount();
});
