import { test } from "node:test";
import assert from "node:assert/strict";
import { placeLandmarks, uniqueIds } from "./docs-ids.ts";

test("html without ids is returned byte-identical", () => {
  const html = '<a class="x" href="#s01">01</a>';
  assert.equal(uniqueIds(html, "ex0"), html);
});

test("an id and everything that points at it move together", () => {
  const out = uniqueIds(
    '<label for="a">L</label><input id="a" aria-describedby="b other"><p id="b">h</p><a href="#b">go</a>',
    "ex1",
  );
  assert.equal(
    out,
    '<label for="a-ex1">L</label><input id="a-ex1" aria-describedby="b-ex1 other"><p id="b-ex1">h</p><a href="#b-ex1">go</a>',
  );
});

test("radio groups are split per placement, other names are left alone", () => {
  const out = uniqueIds('<input type="radio" name="g"><input type="text" name="q">', "st0");
  assert.equal(out, '<input type="radio" name="g-st0"><input type="text" name="q">');
});

test("only a landmark's name takes the placement", () => {
  assert.equal(
    placeLandmarks(
      '<nav aria-label="Contents"><button aria-label="Close">x</button></nav>',
      "bleu",
    ),
    '<nav aria-label="Contents, bleu"><button aria-label="Close">x</button></nav>',
  );
  assert.equal(
    placeLandmarks('<div role="region" aria-label="Scores" tabindex="0"></div>', "jade"),
    '<div role="region" aria-label="Scores, jade" tabindex="0"></div>',
  );
});
