// Run: node --test packages/ui/src/components/toc/Toc.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/toc";
const items = [
  { id: "phases", num: "01", label: "Phases" },
  { id: "map", num: "02", label: "Map" },
  { id: "skills", num: "03", label: "Skills" },
];

const currentLinks = (m: Mounted) =>
  [...m.root.querySelectorAll("[aria-current]")].map((a) => [
    a.getAttribute("href"),
    a.getAttribute("aria-current"),
  ]);
// jsdom has no layout: each section gets the distance from the top it reports.
const addSection = (m: Mounted, id: string, top: number) => {
  const el = m.window.document.createElement("section");
  el.id = id;
  el.getBoundingClientRect = () => ({ top }) as DOMRect;
  m.window.document.body.append(el);
  return el;
};
const scroll = (m: Mounted) =>
  React.act(async () => {
    m.window.dispatchEvent(new m.window.Event("scroll"));
  });
test("a named nav of native links, the active one marked as the location", async () => {
  const m = await mountComponent(DIR, "Toc", { items, activeId: "map" });
  assert.equal(m.root.tagName, "NAV");
  assert.equal(m.root.getAttribute("aria-label"), "Contents");
  assert.equal(m.root.querySelector("p")?.textContent, "Contents");
  assert.deepEqual(
    [...m.root.querySelectorAll("ol > li > a")].map((a) => a.getAttribute("href")),
    ["#phases", "#map", "#skills"],
  );
  assert.deepEqual(currentLinks(m), [["#map", "location"]]);
  await m.unmount();
});

test("without activeId it follows the scroll and ignores missing sections", async () => {
  const m = await mountComponent(DIR, "Toc", { items, offset: 80 });
  assert.deepEqual(currentLinks(m), []);
  const phases = addSection(m, "phases", 300);
  const skills = addSection(m, "skills", 900);
  await scroll(m);
  assert.deepEqual(currentLinks(m), [["#phases", "location"]]);
  phases.getBoundingClientRect = () => ({ top: -600 }) as DOMRect;
  skills.getBoundingClientRect = () => ({ top: 80 }) as DOMRect;
  await scroll(m);
  assert.deepEqual(currentLinks(m), [["#skills", "location"]]);
  await m.unmount();
});

test("activeId wins over the scroll", async () => {
  const m = await mountComponent(DIR, "Toc", { items, activeId: "phases", offset: 80 });
  addSection(m, "skills", 0);
  await scroll(m);
  assert.deepEqual(currentLinks(m), [["#phases", "location"]]);
  await m.unmount();
});

test("a click clears the header and leaves the jump to the browser", async () => {
  const m = await mountComponent(DIR, "Toc", { items, offset: 120 });
  const map = addSection(m, "map", 500);
  const click = async (index: number) => {
    const event = new m.window.MouseEvent("click", { bubbles: true, cancelable: true });
    await React.act(async () => {
      m.root.querySelectorAll("a")[index].dispatchEvent(event);
    });
    return event;
  };
  assert.equal((await click(1)).defaultPrevented, false);
  assert.equal(map.style.scrollMarginTop, "120px");
  assert.equal((await click(2)).defaultPrevented, false);
  await m.unmount();
});

test("the default offset is the header height token plus a margin", async () => {
  const m = await mountComponent(DIR, "Toc", { items, activeId: "map" });
  m.window.document.documentElement.style.setProperty("--ll-nav-h", "64px");
  const map = addSection(m, "map", 500);
  await React.act(async () => {
    m.root
      .querySelectorAll("a")[1]
      .dispatchEvent(new m.window.MouseEvent("click", { bubbles: true, cancelable: true }));
  });
  assert.equal(map.style.scrollMarginTop, "80px");
  await m.unmount();
});

test("the listeners leave with the component", async () => {
  const m = await mountComponent(DIR, "Toc", { items, offset: 80 });
  const removed: string[] = [];
  const remove = m.window.removeEventListener.bind(m.window);
  m.window.removeEventListener = ((type: string, ...rest: [EventListener]) => {
    removed.push(type);
    remove(type, ...rest);
  }) as typeof m.window.removeEventListener;
  await m.unmount();
  for (const type of ["scroll", "resize", "hashchange"]) assert.ok(removed.includes(type), type);
});
