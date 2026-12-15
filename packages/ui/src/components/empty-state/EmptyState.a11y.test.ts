// Run: node --test packages/ui/src/components/empty-state/EmptyState.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/empty-state";

test("a heading named by the title alone, the drawing hidden, the action reachable", async () => {
  const { root, unmount } = await mountComponent(
    DIR,
    "EmptyState",
    {
      title: "No games yet.",
      headingLevel: 2,
      eyebrow: "No matches",
      action: React.createElement("button", { type: "button" }, "See the last patch"),
    },
    "Play three ranked games.",
  );
  assert.equal(root.querySelector("h2")?.textContent, "No games yet.");
  assert.ok(root.querySelector("svg")!.closest("[aria-hidden='true']"));
  assert.equal(root.querySelector("button")!.closest("[aria-hidden]"), null);
  await unmount();
});

test("a custom drawing replaces the sigil and stays hidden; empty parts are left out", async () => {
  const { root, unmount } = await mountComponent(DIR, "EmptyState", {
    title: "No games yet.",
    art: React.createElement("img", { src: "x.png", alt: "" }),
  });
  assert.equal(root.querySelector("svg"), null);
  assert.equal(root.querySelector("img")?.parentElement?.getAttribute("aria-hidden"), "true");
  assert.equal(root.querySelector(".ll-empty-state-body, .ll-empty-state-action"), null);
  assert.equal(root.querySelectorAll("h3").length, 1);
  await unmount();
});
