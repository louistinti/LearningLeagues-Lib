// Run: node --test packages/ui/src/components/card/Card.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/card";

test("with href: one link, named by the title alone, inside the heading", async () => {
  const { root, unmount } = await mountComponent(
    DIR,
    "Card",
    { title: "Jungle", headingLevel: 2, eyebrow: "Role", meta: "12 min", href: "Jungle.html" },
    "You set the pace.",
  );
  const links = root.querySelectorAll("a");
  assert.equal(links.length, 1);
  assert.equal(links[0].textContent, "Jungle");
  assert.equal(links[0].getAttribute("href"), "Jungle.html");
  assert.equal(links[0].parentElement?.tagName, "H2");
  assert.equal(root.tagName, "ARTICLE");
  await unmount();
});

test("the eyebrow comes before the heading and never joins its name", async () => {
  const { root, unmount } = await mountComponent(DIR, "Card", {
    title: "Wards",
    eyebrow: "Vision",
  });
  const heading = root.querySelector("h3")!;
  const eyebrow = root.querySelector(".ll-eyebrow")!;
  assert.equal(heading.textContent, "Wards");
  assert.ok(eyebrow.compareDocumentPosition(heading) & 4);
  await unmount();
});

test("onClick without href: a button that fires once", async () => {
  let clicks = 0;
  const { window, root, unmount } = await mountComponent(DIR, "Card", {
    title: "Wave control",
    onClick: () => clicks++,
  });
  const button = root.querySelector("button")!;
  assert.equal(button.getAttribute("type"), "button");
  button.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
  assert.equal(clicks, 1);
  await unmount();
});

test("a footer control does not fire the card's own click", async () => {
  let card = 0;
  let footer = 0;
  const { window, root, unmount } = await mountComponent(DIR, "Card", {
    title: "Wave control",
    onClick: () => card++,
    footer: React.createElement("button", { id: "f", onClick: () => footer++ }, "Save"),
  });
  root.querySelector("#f")!.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
  assert.deepEqual([card, footer], [0, 1]);
  await unmount();
});

test("current goes on the control, or on the card when it has none", async () => {
  const cases: [Record<string, unknown>, string, string][] = [
    [{ title: "Mid", href: "#" }, "a", "page"],
    [{ title: "Mid", onClick: () => {} }, "button", "true"],
  ];
  for (const [props, selector, value] of cases) {
    const { root, unmount } = await mountComponent(DIR, "Card", { ...props, current: true });
    assert.equal(root.querySelector(selector)!.getAttribute("aria-current"), value);
    assert.equal(root.getAttribute("aria-current"), null);
    await unmount();
  }
  const { root, unmount } = await mountComponent(DIR, "Card", { title: "Mid", current: true });
  assert.equal(root.getAttribute("aria-current"), "true");
  await unmount();
});

test("without a title it is a plain box: no heading, no empty part", async () => {
  const { root, unmount } = await mountComponent(DIR, "Card", {}, "A panel.");
  assert.equal(root.tagName, "DIV");
  assert.equal(root.querySelector("h2, h3, h4, .ll-card-head, .ll-card-footer"), null);
  assert.equal(root.textContent, "A panel.");
  await unmount();
});

test("external opens a new tab and says so in the name", async () => {
  const { root, unmount } = await mountComponent(DIR, "Card", {
    title: "Wave control, the video",
    href: "https://example.com/video",
    external: true,
  });
  const link = root.querySelector("a") as HTMLAnchorElement;
  assert.equal(link.target, "_blank");
  assert.match(link.rel, /noopener/);
  assert.equal(link.textContent, "Wave control, the video (opens in a new tab)");
  await unmount();
});
