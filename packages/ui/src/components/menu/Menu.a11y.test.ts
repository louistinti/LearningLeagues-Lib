// Run: node --test packages/ui/src/components/menu/Menu.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/menu";
const ROLES = {
  label: "Roles",
  items: [
    { label: "Top", href: "#top" },
    { label: "Jungle", href: "#jungle", current: true },
    { label: "Mid", href: "#mid" },
    { label: "Marksman", href: "#marksman" },
  ],
};
const LANGS = {
  label: "Language: EN",
  trigger: "EN",
  items: [
    { label: "Français", value: "fr", hint: "FR" },
    { label: "English", value: "en", hint: "EN" },
    { label: "Español", value: "es", hint: "ES" },
  ],
};

const trigger = (m: Mounted) => m.root.querySelector("button") as HTMLButtonElement;
const list = (m: Mounted) => m.root.querySelector("[role=menu]");
const focused = (m: Mounted) =>
  m.window.document.activeElement?.querySelector(".ll-menu-label")?.textContent;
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
// What a browser does for Enter and Space on a button.
const click = (el: Element) => React.act(async () => (el as HTMLElement).click());

test("closed, it is a named menu button and nothing else", async () => {
  const m = await mountComponent(DIR, "Menu", LANGS);
  const b = trigger(m);
  assert.equal(b.getAttribute("type"), "button");
  assert.equal(b.getAttribute("aria-label"), "Language: EN");
  assert.equal(b.textContent, "EN");
  assert.equal(b.getAttribute("aria-haspopup"), "menu");
  assert.equal(b.getAttribute("aria-expanded"), "false");
  assert.equal(b.getAttribute("aria-controls"), null);
  assert.equal(list(m), null);
  await m.unmount();
});

test("opening names, links and focuses the menu", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  assert.equal(trigger(m).textContent, "Roles");
  assert.equal(trigger(m).getAttribute("aria-current"), "true");
  await click(trigger(m));
  assert.equal(trigger(m).getAttribute("aria-expanded"), "true");
  assert.equal(trigger(m).getAttribute("aria-controls"), list(m)?.id);
  assert.equal(list(m)?.getAttribute("aria-label"), "Roles");
  const items = [...m.root.querySelectorAll("[role=menuitem]")];
  assert.deepEqual(
    items.map((a) => [a.tagName, a.getAttribute("href"), a.getAttribute("aria-current")]),
    [
      ["A", "#top", null],
      ["A", "#jungle", "page"],
      ["A", "#mid", null],
      ["A", "#marksman", null],
    ],
  );
  assert.equal(focused(m), "Top");
  await click(trigger(m));
  assert.equal(list(m), null);
  await m.unmount();
});

test("the arrows open at either end and wrap, Home and End jump", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  trigger(m).focus();
  await press(m, "ArrowUp");
  assert.equal(focused(m), "Marksman");
  for (const [key, label] of [
    ["ArrowDown", "Top"],
    ["ArrowDown", "Jungle"],
    ["End", "Marksman"],
    ["Home", "Top"],
    ["ArrowUp", "Marksman"],
  ]) {
    assert.equal((await press(m, key)).defaultPrevented, true);
    assert.equal(focused(m), label, key);
  }
  await press(m, "Escape");
  await press(m, "ArrowDown");
  assert.equal(focused(m), "Top");
  await m.unmount();
});

test("a letter goes to the next item that starts with it, whatever the case", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  trigger(m).focus();
  await press(m, "ArrowDown");
  await press(m, "m");
  assert.equal(focused(m), "Mid");
  await press(m, "M", { shiftKey: true });
  assert.equal(focused(m), "Marksman");
  await press(m, "m");
  assert.equal(focused(m), "Mid");
  await press(m, "x");
  assert.equal(focused(m), "Mid");
  await press(m, "t", { ctrlKey: true });
  assert.equal(focused(m), "Mid");
  await m.unmount();
});

test("Escape closes, returns to the button and stops there", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  let escaped = 0;
  m.window.document.body.addEventListener("keydown", () => escaped++);
  trigger(m).focus();
  await press(m, "ArrowDown");
  escaped = 0;
  const event = await press(m, "Escape");
  assert.equal(list(m), null);
  assert.equal(m.window.document.activeElement, trigger(m));
  assert.equal(event.defaultPrevented, true);
  assert.equal(escaped, 0);
  await m.unmount();
});

test("Tab closes and lets the browser move on from the button", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  trigger(m).focus();
  await press(m, "ArrowDown");
  const event = await press(m, "Tab");
  assert.equal(list(m), null);
  assert.equal(event.defaultPrevented, false);
  assert.equal(m.window.document.activeElement, trigger(m));
  await m.unmount();
});

test("a press outside closes, a press inside does not", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  await click(trigger(m));
  const pointer = (el: Element) =>
    React.act(async () => {
      el.dispatchEvent(new m.window.Event("pointerdown", { bubbles: true }));
    });
  await pointer(list(m)!);
  assert.notEqual(list(m), null);
  await pointer(m.window.document.body);
  assert.equal(list(m), null);
  await m.unmount();
});

test("Space follows a link", async () => {
  const m = await mountComponent(DIR, "Menu", ROLES);
  trigger(m).focus();
  await press(m, "ArrowDown");
  const followed: (string | null)[] = [];
  list(m)!.addEventListener("click", (e) =>
    followed.push((e.target as Element).getAttribute("href")),
  );
  await press(m, " ");
  assert.deepEqual(followed, ["#top"]);
  assert.equal(list(m), null);
  await m.unmount();
});

const checked = (m: Mounted) =>
  [...m.root.querySelectorAll("[role=menuitemradio]")].map((b) => b.getAttribute("aria-checked"));

test("a controlled choice opens on the checked item and reports the new one", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "Menu", {
    ...LANGS,
    value: "en",
    onChange: (v: string) => seen.push(v),
  });
  trigger(m).focus();
  await press(m, "ArrowDown");
  assert.deepEqual(checked(m), ["false", "true", "false"]);
  assert.equal(focused(m), "English");
  await press(m, "ArrowDown");
  await click(m.window.document.activeElement!);
  assert.deepEqual(seen, ["es"]);
  assert.equal(list(m), null);
  assert.equal(m.window.document.activeElement, trigger(m));
  await press(m, "ArrowDown");
  assert.deepEqual(checked(m), ["false", "true", "false"]);
  await m.unmount();
});

test("without value the menu remembers the choice", async () => {
  const m = await mountComponent(DIR, "Menu", LANGS);
  await click(trigger(m));
  assert.deepEqual(checked(m), ["false", "false", "false"]);
  await click(m.root.querySelectorAll("[role=menuitemradio]")[2]);
  await click(trigger(m));
  assert.deepEqual(checked(m), ["false", "false", "true"]);
  assert.equal(focused(m), "Español");
  await m.unmount();
});

test("defaultValue is the checked item when the menu keeps the state", async () => {
  const m = await mountComponent(DIR, "Menu", { ...LANGS, defaultValue: "es" });
  await click(trigger(m));
  assert.equal(focused(m), "Español");
  assert.equal(m.root.querySelector("[aria-checked=true] .ll-menu-label")?.textContent, "Español");
  await m.unmount();
});
