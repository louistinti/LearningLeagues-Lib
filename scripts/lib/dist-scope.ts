// Scope rules of dist/ll-lib.jsx (2026-12-15). Every component lands in ONE
// script, so two components declaring the same top-level name would silently
// overwrite each other; and the host is a set of classic scripts, so a
// top-level `function Breadcrumb` of the host would replace the library's own
// binding wherever one library component renders another. The generator
// therefore refuses a collision and wraps the script in a function scope:
// only window.LL leaves it. Pure, locked by dist-scope.test.ts (gate 10).

/** Names declared at column 0 of esbuild's (prettier-shaped) output. */
export function topLevelNames(code: string): string[] {
  return [
    ...code.matchAll(/^(?:async\s+)?(?:function\*?|const|let|var|class)\s+([A-Za-z_$][\w$]*)/gm),
  ].map((m) => m[1]);
}

/** One line per name declared by more than one component. */
export function scopeCollisions(units: { slug: string; code: string }[]): string[] {
  const owners = new Map<string, string[]>();
  for (const { slug, code } of units)
    for (const name of topLevelNames(code)) owners.set(name, [...(owners.get(name) ?? []), slug]);
  return [...owners]
    .filter(([, slugs]) => slugs.length > 1)
    .map(
      ([name, slugs]) =>
        `top-level name "${name}" is declared by ${slugs.join(" and ")}: prefix it with the component's name`,
    );
}

/** The whole library inside one function scope, exposed only as window.LL. */
export function wrapScope(body: string, exportNames: string[]): string {
  return `(function () {\n${body}\nwindow.LL = Object.assign(window.LL || {}, { ${exportNames.join(", ")} });\n})();\n`;
}
