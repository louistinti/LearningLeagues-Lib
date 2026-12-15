// Run: node --test packages/ui/src/components/description-list/DescriptionList.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/description-list";

test("a dl of groups, each with one dt then one dd, in both variants", async () => {
  for (const variant of ["spec", "glossary"]) {
    const { root, unmount } = await mountComponent(DIR, "DescriptionList", {
      variant,
      items: [
        { term: "Starter", description: "World Atlas" },
        { term: "Core", description: "Redemption" },
      ],
    });
    assert.equal(root.tagName, "DL");
    assert.deepEqual(
      [...root.children].map((group) => [...group.children].map((el) => el.tagName)),
      [
        ["DT", "DD"],
        ["DT", "DD"],
      ],
    );
    assert.equal(root.querySelector("dd")?.textContent, "World Atlas");
    await unmount();
  }
});
