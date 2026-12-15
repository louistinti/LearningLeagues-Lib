// Run: node --test packages/ui/src/components/checkbox/Checkbox.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/checkbox";
const inputOf = (root: Element) => root.querySelector("input") as HTMLInputElement;

async function clickText({ window, root }: Mounted) {
  await React.act(async () => {
    root
      .querySelector(".ll-checkbox-label")!
      .dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

test("a native checkbox named by the label around it", async () => {
  const { root, unmount } = await mountComponent(DIR, "Checkbox", {
    label: "Keep my wards up",
    name: "wards",
    value: "yes",
    id: "wards",
  });
  const input = inputOf(root);
  assert.equal(input.type, "checkbox");
  assert.equal(input.id, "wards");
  assert.equal(input.value, "yes");
  assert.equal(input.labels?.[0], root);
  assert.equal(root.textContent, "Keep my wards up");
  await unmount();
});

test("help describes the input and stays out of its name", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "Checkbox", {
    label: "Weekly recap",
    help: "One email every Monday.",
  });
  const text = (attribute: string) =>
    window.document.getElementById(inputOf(root).getAttribute(attribute)!)?.textContent;
  assert.equal(text("aria-labelledby"), "Weekly recap");
  assert.equal(text("aria-describedby"), "One email every Monday.");
  await unmount();
});

test("uncontrolled: a click on the text toggles it and reports the state", async () => {
  const seen: boolean[] = [];
  const m = await mountComponent(DIR, "Checkbox", {
    label: "Weekly recap",
    variant: "row",
    defaultChecked: true,
    onChange: (v: boolean) => seen.push(v),
  });
  assert.equal(inputOf(m.root).checked, true);
  await clickText(m);
  await clickText(m);
  assert.deepEqual(seen, [false, true]);
  assert.equal(inputOf(m.root).checked, true);
  await m.unmount();
});

test("controlled: reports the state and waits for the parent", async () => {
  const seen: boolean[] = [];
  const m = await mountComponent(DIR, "Checkbox", {
    label: "Weekly recap",
    checked: false,
    onChange: (v: boolean) => seen.push(v),
  });
  await clickText(m);
  assert.deepEqual(seen, [true]);
  assert.equal(inputOf(m.root).checked, false);
  await m.unmount();
});

test("disabled: a click changes nothing", async () => {
  const seen: boolean[] = [];
  const m = await mountComponent(DIR, "Checkbox", {
    label: "Weekly recap",
    disabled: true,
    onChange: (v: boolean) => seen.push(v),
  });
  await clickText(m);
  assert.deepEqual(seen, []);
  assert.equal(inputOf(m.root).checked, false);
  await m.unmount();
});
