// Run: node --test packages/ui/src/components/choice-group/ChoiceGroup.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/choice-group";
const OPTIONS = [
  { value: "a1", label: "Recall" },
  { value: "b2", label: "Ward the river", description: "Then look at the map." },
  { value: "c3", label: "Trade", disabled: true },
];

const radiosOf = (root: Element) => [...root.querySelectorAll("input")] as HTMLInputElement[];
const picked = (root: Element) =>
  radiosOf(root)
    .filter((r) => r.checked)
    .map((r) => r.value);

async function clickOption({ window, root }: Mounted, index: number) {
  await React.act(async () => {
    root
      .querySelectorAll(".ll-choice-group-label")
      [index].dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

test("a fieldset named by its legend, even when the legend is hidden on screen", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "ChoiceGroup", {
    label: "Your lane is pushed. What do you do?",
    hideLabel: true,
    options: OPTIONS,
  });
  assert.equal(root.tagName, "FIELDSET");
  const legend = window.document.getElementById(root.getAttribute("aria-labelledby")!);
  assert.equal(legend?.tagName, "LEGEND");
  assert.equal(legend?.textContent, "Your lane is pushed. What do you do?");
  await unmount();
});

test("native radios share one name, generated or given", async () => {
  const auto = await mountComponent(DIR, "ChoiceGroup", { label: "Pick", options: OPTIONS });
  const names = new Set(radiosOf(auto.root).map((r) => r.name));
  assert.equal(names.size, 1);
  assert.ok([...names][0]);
  assert.deepEqual(
    radiosOf(auto.root).map((r) => [r.type, r.disabled]),
    [
      ["radio", false],
      ["radio", false],
      ["radio", true],
    ],
  );
  await auto.unmount();
  const given = await mountComponent(DIR, "ChoiceGroup", {
    label: "Pick",
    options: OPTIONS,
    name: "move",
  });
  assert.equal(radiosOf(given.root)[0].name, "move");
  await given.unmount();
});

test("markers are hidden, and a description stays out of the name", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "ChoiceGroup", {
    label: "Pick",
    options: OPTIONS,
    markers: true,
  });
  const markers = [...root.querySelectorAll(".ll-choice-group-marker")];
  assert.deepEqual(
    markers.map((m) => [m.textContent, m.getAttribute("aria-hidden")]),
    [
      ["A", "true"],
      ["B", "true"],
      ["C", "true"],
    ],
  );
  const text = (attribute: string) =>
    window.document.getElementById(radiosOf(root)[1].getAttribute(attribute)!)?.textContent;
  assert.equal(text("aria-labelledby"), "Ward the river");
  assert.equal(text("aria-describedby"), "Then look at the map.");
  await unmount();
});

test("uncontrolled: a click on an option moves the pick and reports its value", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "ChoiceGroup", {
    label: "Pick",
    options: OPTIONS,
    defaultValue: "a1",
    onChange: (v: string) => seen.push(v),
  });
  assert.deepEqual(picked(m.root), ["a1"]);
  await clickOption(m, 1);
  assert.deepEqual(seen, ["b2"]);
  assert.deepEqual(picked(m.root), ["b2"]);
  await clickOption(m, 2);
  assert.deepEqual(seen, ["b2"], "a disabled option cannot be picked");
  await m.unmount();
});

test('controlled: value="" picks nothing, and a click waits for the parent', async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "ChoiceGroup", {
    label: "Pick",
    options: OPTIONS,
    value: "",
    onChange: (v: string) => seen.push(v),
  });
  assert.deepEqual(picked(m.root), []);
  await clickOption(m, 0);
  assert.deepEqual(seen, ["a1"]);
  assert.deepEqual(picked(m.root), []);
  await m.unmount();
});

test("an error marks the group and describes it in words", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "ChoiceGroup", {
    label: "Pick",
    options: OPTIONS,
    error: "Pick one to continue.",
  });
  assert.equal(root.getAttribute("aria-invalid"), "true");
  assert.equal(
    window.document.getElementById(root.getAttribute("aria-describedby")!)?.textContent,
    "Error: Pick one to continue.",
  );
  await unmount();
});

test("required is written in the question, help describes the group", async () => {
  const { root, unmount } = await mountComponent(DIR, "ChoiceGroup", {
    label: "Goal",
    required: true,
    help: "You can change it later.",
    options: [{ value: "climb", label: "Climb" }],
  });
  assert.equal(root.querySelector("legend")?.textContent, "Goal (required)");
  assert.equal(root.getAttribute("aria-required"), "true");
  const help = root.ownerDocument.getElementById(root.getAttribute("aria-describedby") ?? "");
  assert.equal(help?.textContent, "You can change it later.");
  await unmount();
});
