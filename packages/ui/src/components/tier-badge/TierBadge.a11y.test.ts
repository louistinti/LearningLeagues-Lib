// Run: node --test packages/ui/src/components/tier-badge/TierBadge.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/tier-badge";

test("the rank is written and the crest is hidden", async () => {
  for (const size of ["sm", "lg"]) {
    const { root, unmount } = await mountComponent(DIR, "TierBadge", {
      tier: "gold",
      division: "IV",
      lp: 68,
      size,
    });
    assert.equal(root.textContent, "Gold IV 68 LP");
    assert.equal(root.querySelector("svg")?.getAttribute("aria-hidden"), "true");
    await unmount();
  }
});

test("a top tier drops its division, and 0 LP is still shown", async () => {
  for (const [tier, name] of [
    ["master", "Master"],
    ["grandmaster", "Grandmaster"],
    ["challenger", "Challenger"],
  ]) {
    const { root, unmount } = await mountComponent(DIR, "TierBadge", {
      tier,
      division: "I",
      lp: 0,
    });
    assert.equal(root.textContent, `${name} 0 LP`);
    await unmount();
  }
});
