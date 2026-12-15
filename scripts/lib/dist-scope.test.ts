import { test } from "node:test";
import assert from "node:assert/strict";
import { topLevelNames, scopeCollisions, wrapScope } from "./dist-scope.ts";

test("topLevelNames reads column-0 declarations only", () => {
  const code =
    "const A = 1;\nfunction B() {\n  const inner = 2;\n}\nasync function C() {}\nclass D {}\nlet e;\n";
  assert.deepEqual(topLevelNames(code), ["A", "B", "C", "D", "e"]);
});

test("a name declared by two components is reported with both owners", () => {
  const found = scopeCollisions([
    { slug: "tabs", code: "const KEYS = [];\nfunction Tabs() {}\n" },
    { slug: "menu", code: "const KEYS = [];\nfunction Menu() {}\n" },
  ]);
  assert.equal(found.length, 1);
  assert.match(found[0], /"KEYS" is declared by tabs and menu/);
});

test("distinct names are clean", () => {
  assert.deepEqual(
    scopeCollisions([
      { slug: "tabs", code: "function Tabs() {}\n" },
      { slug: "menu", code: "function Menu() {}\n" },
    ]),
    [],
  );
});

// The reason the wrapper exists: the host declares a global of the same name
// AFTER the library, and the library component must keep rendering its own.
test("a host global of the same name does not replace the library's binding", () => {
  const window: { LL?: { Outer: () => string } } = {};
  const host = { window };
  const lib = wrapScope(
    'function Inner() { return "library"; }\nfunction Outer() { return Inner(); }',
    ["Inner", "Outer"],
  );
  new Function("window", lib)(host.window);
  (globalThis as Record<string, unknown>).Inner = () => "host";
  assert.equal(window.LL?.Outer(), "library");
  delete (globalThis as Record<string, unknown>).Inner;
});
