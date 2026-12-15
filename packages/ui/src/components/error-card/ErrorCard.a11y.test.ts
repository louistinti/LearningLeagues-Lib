// Run: node --test packages/ui/src/components/error-card/ErrorCard.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/error-card";
const props = { title: "Warding too late", symptom: "S text", cause: "C text", fix: "F text" };

test("a description list pairs each label with its text, in order", async () => {
  const { root, unmount } = await mountComponent(DIR, "ErrorCard", props);
  const text = (selector: string) =>
    Array.from(root.querySelectorAll(`dl > div > ${selector}`), (el) => el.textContent);
  assert.deepEqual(text("dt"), ["Symptom", "Cause", "Fix"]);
  assert.deepEqual(text("dd"), ["S text", "C text", "F text"]);
  await unmount();
});

test("one label can change alone, and the number stays out of the heading", async () => {
  const { root, unmount } = await mountComponent(DIR, "ErrorCard", {
    ...props,
    num: "03",
    headingLevel: 4,
    labels: { fix: "Do this" },
  });
  assert.deepEqual(
    Array.from(root.querySelectorAll("dt"), (el) => el.textContent),
    ["Symptom", "Cause", "Do this"],
  );
  assert.equal(root.querySelector("h4")?.textContent, "Warding too late");
  const num = root.querySelector(".ll-error-card-num")!;
  assert.equal(num.textContent, "03");
  assert.equal(num.getAttribute("aria-hidden"), "true");
  await unmount();
});
