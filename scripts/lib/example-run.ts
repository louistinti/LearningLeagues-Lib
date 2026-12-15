// Runs the code an example prints, the way an agent would paste it: every
// library component in scope, React, and nothing else. A name the snippet
// forgot to declare is a ReferenceError here instead of a blank page in the
// product. A snippet is one JSX element, or a few declarations followed by
// the JSX (the first line that starts with "<" or "{" at column 0).
import { buildSync, transformSync } from "esbuild";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const requireFromRoot = createRequire(resolve("package.json"));

export function splitExample(code: string): { setup: string; jsx: string } {
  const lines = code.split("\n");
  const start = lines.findIndex((l) => /^[<{]/.test(l));
  return start < 0
    ? { setup: code, jsx: "" }
    : { setup: lines.slice(0, start).join("\n"), jsx: lines.slice(start).join("\n") };
}

/** A function that renders one snippet to HTML, or throws what it throws. */
export function exampleRunner(componentsDir: string, slugs: string[]): (code: string) => string {
  const { outputFiles } = buildSync({
    stdin: {
      contents: slugs.map((s) => `export * from "./${s}/index.ts";`).join("\n"),
      resolveDir: resolve(componentsDir),
      loader: "ts",
    },
    bundle: true,
    format: "cjs",
    platform: "node",
    external: ["react", "react-dom"],
    write: false,
    logLevel: "silent",
  });
  const mod = { exports: {} as Record<string, unknown> };
  new Function("module", "exports", "require", outputFiles[0].text)(
    mod,
    mod.exports,
    requireFromRoot,
  );
  const React = requireFromRoot("react");
  const { renderToStaticMarkup } = requireFromRoot("react-dom/server");
  const names = Object.keys(mod.exports);
  return (code) => {
    const { setup, jsx } = splitExample(code);
    const source = `function Example() {\n${setup}\nreturn (<>${jsx}</>);\n}`;
    const js = transformSync(source, { loader: "tsx", jsx: "transform" }).code;
    const Example = new Function("React", ...names, `"use strict";${js}; return Example;`)(
      React,
      ...names.map((n) => mod.exports[n]),
    );
    return renderToStaticMarkup(React.createElement(Example));
  };
}
