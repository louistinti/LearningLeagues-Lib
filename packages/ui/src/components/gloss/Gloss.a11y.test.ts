// jsdom has no layout: the placement belongs to a browser.
// Run: node --test packages/ui/src/components/gloss/Gloss.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/gloss";

async function mountGloss() {
  const mounted = await mountComponent(
    DIR,
    "Gloss",
    { term: "Creep Score", definition: "Minions you last-hit for gold." },
    "CS",
  );
  const { window, root } = mounted;
  // The placement reads this global, which the mount helper does not set.
  (globalThis as { getComputedStyle?: unknown }).getComputedStyle =
    window.getComputedStyle.bind(window);
  const body = window.document.body;
  const button = root.querySelector("button")!;
  const bubble = window.document.getElementById(button.getAttribute("aria-controls")!)!;
  const act = (fn: () => void) => React.act(async () => fn());
  const pointer = (type: string, target: EventTarget, pointerType: string) => {
    const e = new window.MouseEvent(type, { bubbles: true, relatedTarget: body });
    Object.defineProperty(e, "pointerType", { value: pointerType });
    target.dispatchEvent(e);
  };
  return {
    ...mounted,
    body,
    button,
    bubble,
    act,
    isOpen: () => {
      assert.equal(button.getAttribute("aria-expanded"), String(!bubble.hidden));
      return !bubble.hidden;
    },
    click: () => act(() => button.click()),
    // React derives enter and leave from over and out.
    enter: (type = "mouse") => act(() => pointer("pointerover", button, type)),
    leave: () => act(() => pointer("pointerout", button, "mouse")),
    press: (target: EventTarget) => act(() => pointer("pointerdown", target, "touch")),
    escape: async () => {
      const e = new window.KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      });
      await act(() => void body.dispatchEvent(e));
      return e;
    },
  };
}

test("a button named by the term, its bubble next in the document and hidden", async () => {
  const g = await mountGloss();
  assert.equal(g.button.getAttribute("type"), "button");
  assert.equal(g.button.textContent, "CS");
  assert.equal(g.button.nextElementSibling, g.bubble);
  assert.match(g.bubble.textContent!, /Creep Score.*Minions you last-hit for gold\./);
  assert.equal(g.isOpen(), false);
  await g.unmount();
});

test("only phrasing content, so it is valid inside a paragraph", async () => {
  const g = await mountGloss();
  for (const el of [g.root, ...Array.from(g.root.querySelectorAll("*"))])
    assert.ok(["SPAN", "BUTTON"].includes(el.tagName), el.tagName);
  await g.unmount();
});

test("a press opens and closes; Escape closes and is used up", async () => {
  const g = await mountGloss();
  await g.click();
  assert.equal(g.isOpen(), true);
  await g.click();
  assert.equal(g.isOpen(), false);
  await g.click();
  assert.equal((await g.escape()).defaultPrevented, true);
  assert.equal(g.isOpen(), false);
  assert.equal((await g.escape()).defaultPrevented, false);
  await g.unmount();
});

test("the mouse opens it and leaving closes it, unless a press pinned it", async () => {
  const g = await mountGloss();
  await g.enter("touch");
  assert.equal(g.isOpen(), false);
  await g.enter();
  assert.equal(g.isOpen(), true);
  await g.leave();
  assert.equal(g.isOpen(), false);
  await g.enter();
  await g.click();
  await g.leave();
  assert.equal(g.isOpen(), true);
  await g.unmount();
});

test("a press outside closes, a press in the bubble does not", async () => {
  const g = await mountGloss();
  await g.click();
  await g.press(g.bubble);
  assert.equal(g.isOpen(), true);
  await g.press(g.body);
  assert.equal(g.isOpen(), false);
  await g.unmount();
});

test("focus leaving closes; focus in the bubble returns to the term on Escape", async () => {
  const g = await mountGloss();
  await g.act(() => g.button.focus());
  await g.click();
  await g.act(() => g.bubble.focus());
  assert.equal(g.isOpen(), true);
  await g.escape();
  assert.equal(g.isOpen(), false);
  assert.equal(g.window.document.activeElement, g.button);
  await g.click();
  await g.act(() => g.button.blur());
  assert.equal(g.isOpen(), false);
  await g.unmount();
});
