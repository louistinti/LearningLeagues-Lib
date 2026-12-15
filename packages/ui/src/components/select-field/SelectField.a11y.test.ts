// Run: node --test packages/ui/src/components/select-field/SelectField.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/select-field";
const OPTIONS = [
  { value: "top", label: "Top" },
  { value: "mid", label: "Mid" },
  { value: "adc", label: "ADC", disabled: true },
];

const selectOf = (root: Element) => root.querySelector("select") as HTMLSelectElement;

async function choose({ window, root }: Mounted, value: string) {
  await React.act(async () => {
    selectOf(root).value = value;
    selectOf(root).dispatchEvent(new window.Event("change", { bubbles: true }));
  });
}

test("the label names the select and the chevron is hidden", async () => {
  const { root, unmount } = await mountComponent(DIR, "SelectField", {
    label: "Main role",
    options: OPTIONS,
    required: true,
  });
  const select = selectOf(root);
  assert.equal(select.labels?.[0].textContent, "Main role (required)");
  assert.equal(select.required, true);
  assert.equal(root.querySelector("svg")?.getAttribute("aria-hidden"), "true");
  assert.equal(select.options[2].disabled, true);
  await unmount();
});

test("the placeholder is selected at the start, empty and cannot be picked", async () => {
  const { root, unmount } = await mountComponent(DIR, "SelectField", {
    label: "Main role",
    options: OPTIONS,
    placeholder: "Choose a role",
  });
  const select = selectOf(root);
  assert.equal(select.value, "");
  assert.equal(select.selectedOptions[0].textContent, "Choose a role");
  assert.equal(select.selectedOptions[0].disabled, true);
  await unmount();
});

test("a start value wins over the placeholder", async () => {
  const { root, unmount } = await mountComponent(DIR, "SelectField", {
    label: "Main role",
    options: OPTIONS,
    placeholder: "Choose a role",
    defaultValue: "mid",
  });
  assert.equal(selectOf(root).value, "mid");
  await unmount();
});

test("uncontrolled: keeps the choice and reports its value", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "SelectField", {
    label: "Main role",
    options: OPTIONS,
    placeholder: "Choose a role",
    onChange: (v: string) => seen.push(v),
  });
  await choose(m, "mid");
  assert.deepEqual(seen, ["mid"]);
  assert.equal(selectOf(m.root).value, "mid");
  await m.unmount();
});

test("controlled: reports the value and waits for the parent", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "SelectField", {
    label: "Main role",
    options: OPTIONS,
    placeholder: "Choose a role",
    value: "",
    onChange: (v: string) => seen.push(v),
  });
  await choose(m, "mid");
  assert.deepEqual(seen, ["mid"]);
  assert.equal(selectOf(m.root).value, "");
  await m.unmount();
});

test("error and help describe the select, the error first and in words", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "SelectField", {
    label: "Main role",
    options: OPTIONS,
    help: "Sets the guides shown first.",
    error: "Choose a role.",
  });
  const select = selectOf(root);
  assert.equal(select.getAttribute("aria-invalid"), "true");
  const described = select
    .getAttribute("aria-describedby")!
    .split(" ")
    .map((id) => window.document.getElementById(id)?.textContent);
  assert.deepEqual(described, ["Error: Choose a role.", "Sets the guides shown first."]);
  await unmount();
});

test("an empty value without a placeholder shows nothing chosen, not the first option", async () => {
  const { root, unmount } = await mountComponent(DIR, "SelectField", {
    label: "Rank",
    value: "",
    onChange: () => {},
    options: [{ value: "gold", label: "Gold" }],
  });
  const select = root.querySelector("select") as HTMLSelectElement;
  assert.equal(select.value, "");
  assert.equal(select.options[0].disabled, true);
  await unmount();
});
