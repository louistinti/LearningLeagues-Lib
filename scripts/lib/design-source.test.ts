import { test } from "node:test";
import assert from "node:assert/strict";
import { designSourceProblem } from "./design-source.ts";

test("a Figma node or a declared code-first component is accepted", () => {
  assert.equal(designSourceProblem({ designNode: "16:18" }), null);
  assert.equal(designSourceProblem({ designSource: "code" }), null);
});

test("silence, an empty node, both at once and another word are refused", () => {
  assert.match(designSourceProblem({}) ?? "", /no designNode/);
  assert.match(designSourceProblem({ designNode: "" }) ?? "", /no designNode/);
  assert.match(
    designSourceProblem({ designNode: "16:18", designSource: "code" }) ?? "",
    /contradict/,
  );
  assert.match(designSourceProblem({ designSource: "later" }) ?? "", /must be "code"/);
});
