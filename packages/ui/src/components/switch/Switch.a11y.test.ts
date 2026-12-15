// Run: node --test packages/ui/src/components/switch/Switch.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/switch";
const inputOf = (root: Element) => root.querySelector("input") as HTMLInputElement;

async function clickText({ window, root }: Mounted) {
  await React.act(async () => {
    root
      .querySelector(".ll-switch-label")!
      .dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

test("a native checkbox with the switch role, named by its label", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "Switch", {
    label: "Competition mode",
    help: "Hides the beginner tips.",
  });
  const input = inputOf(root);
  const text = (attribute: string) =>
    window.document.getElementById(input.getAttribute(attribute)!)?.textContent;
  assert.equal(input.type, "checkbox");
  assert.equal(input.getAttribute("role"), "switch");
  assert.equal(input.labels?.[0], root);
  assert.equal(text("aria-labelledby"), "Competition mode");
  assert.equal(text("aria-describedby"), "Hides the beginner tips.");
  await unmount();
});

test("uncontrolled: a click on the text moves it and reports the state", async () => {
  const seen: boolean[] = [];
  const m = await mountComponent(DIR, "Switch", {
    label: "Competition mode",
    onChange: (v: boolean) => seen.push(v),
  });
  assert.equal(inputOf(m.root).checked, false);
  await clickText(m);
  assert.deepEqual(seen, [true]);
  assert.equal(inputOf(m.root).checked, true);
  await m.unmount();
});

test("controlled: reports the state and waits for the parent", async () => {
  const seen: boolean[] = [];
  const m = await mountComponent(DIR, "Switch", {
    label: "Competition mode",
    checked: true,
    onChange: (v: boolean) => seen.push(v),
  });
  await clickText(m);
  assert.deepEqual(seen, [false]);
  assert.equal(inputOf(m.root).checked, true);
  await m.unmount();
});

test("disabled: a click changes nothing", async () => {
  const seen: boolean[] = [];
  const m = await mountComponent(DIR, "Switch", {
    label: "Competition mode",
    disabled: true,
    onChange: (v: boolean) => seen.push(v),
  });
  await clickText(m);
  assert.deepEqual(seen, []);
  assert.equal(inputOf(m.root).checked, false);
  await m.unmount();
});
