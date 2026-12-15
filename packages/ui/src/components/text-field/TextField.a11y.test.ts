// Run: node --test packages/ui/src/components/text-field/TextField.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent, type Mounted } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/text-field";

type Control = HTMLInputElement | HTMLTextAreaElement;
const controlOf = (root: Element) => root.querySelector("input, textarea") as Control;

// React listens to the native value setter, so the test types through it.
async function typeText({ window, root }: Mounted, text: string) {
  const el = controlOf(root);
  const proto =
    el.tagName === "INPUT"
      ? window.HTMLInputElement.prototype
      : window.HTMLTextAreaElement.prototype;
  await React.act(async () => {
    Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(el, text);
    el.dispatchEvent(new window.Event("input", { bubbles: true }));
  });
}

test("the label names the control, and a given id lands on the control", async () => {
  const { root, unmount } = await mountComponent(DIR, "TextField", { label: "Email", id: "mail" });
  const el = controlOf(root);
  assert.equal(el.id, "mail");
  assert.equal(el.labels?.length, 1);
  assert.equal(el.labels?.[0].textContent, "Email");
  assert.equal(el.getAttribute("aria-invalid"), null);
  assert.equal(el.getAttribute("aria-describedby"), null);
  await unmount();
});

test("error and help describe the control, the error first and in words", async () => {
  const { window, root, unmount } = await mountComponent(DIR, "TextField", {
    label: "Email",
    help: "We never share it.",
    error: "Add the domain.",
  });
  const el = controlOf(root);
  assert.equal(el.getAttribute("aria-invalid"), "true");
  const described = el
    .getAttribute("aria-describedby")!
    .split(" ")
    .map((id) => window.document.getElementById(id)?.textContent);
  assert.deepEqual(described, ["Error: Add the domain.", "We never share it."]);
  await unmount();
});

test("required is native and written in the label", async () => {
  const { root, unmount } = await mountComponent(DIR, "TextField", {
    label: "Summoner name",
    required: true,
  });
  assert.equal(controlOf(root).required, true);
  assert.equal(root.querySelector("label")?.textContent, "Summoner name (required)");
  await unmount();
});

test("uncontrolled: keeps what is typed and reports the text", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "TextField", {
    label: "Summoner name",
    defaultValue: "Hex",
    onChange: (v: string) => seen.push(v),
  });
  assert.equal(controlOf(m.root).value, "Hex");
  await typeText(m, "Hextech");
  assert.deepEqual(seen, ["Hextech"]);
  assert.equal(controlOf(m.root).value, "Hextech");
  await m.unmount();
});

test("controlled: reports the text and waits for the parent", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "TextField", {
    label: "Summoner name",
    value: "Hex",
    onChange: (v: string) => seen.push(v),
  });
  await typeText(m, "Hextech");
  assert.deepEqual(seen, ["Hextech"]);
  assert.equal(controlOf(m.root).value, "Hex");
  await m.unmount();
});

test("multiline renders a textarea that also reports its text", async () => {
  const seen: string[] = [];
  const m = await mountComponent(DIR, "TextField", {
    label: "Notes",
    multiline: true,
    rows: 6,
    onChange: (v: string) => seen.push(v),
  });
  const el = controlOf(m.root) as HTMLTextAreaElement;
  assert.equal(el.tagName, "TEXTAREA");
  assert.equal(el.rows, 6);
  assert.equal(el.labels?.[0].textContent, "Notes");
  await typeText(m, "Ward earlier");
  assert.deepEqual(seen, ["Ward earlier"]);
  await m.unmount();
});

test("the search icon is hidden and belongs to search only", async () => {
  const search = await mountComponent(DIR, "TextField", { label: "Find", type: "search" });
  assert.equal(search.root.querySelector("svg")?.getAttribute("aria-hidden"), "true");
  await search.unmount();
  const text = await mountComponent(DIR, "TextField", { label: "Find" });
  assert.equal(text.root.querySelector("svg"), null);
  await text.unmount();
});

test("the live region is there before any error, so the error is announced", async () => {
  const empty = await mountComponent(DIR, "TextField", { label: "Email" });
  assert.equal(empty.root.querySelector("[aria-live=polite]")?.childNodes.length, 0);
  await empty.unmount();
  const wrong = await mountComponent(DIR, "TextField", { label: "Email", error: "Add the @." });
  assert.match(wrong.root.querySelector("[aria-live=polite]")?.textContent ?? "", /Add the @\./);
  await wrong.unmount();
});
