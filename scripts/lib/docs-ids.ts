// The docs pages repeat each rendered example (stage, one tile per accent,
// one stage per state). A component that wires a label to its control carries
// ids, so a repeated example would repeat them: duplicate ids break the
// label/control relation and redden the docs accessibility gate. Each
// placement gets its own suffix, applied to the ids AND to every attribute
// that points at them; radio group names follow, or every copy on the page
// would join one group. HTML without ids comes back byte-identical.
// Pure, locked by docs-ids.test.ts (gate 10).
const REFS = [
  "for",
  "aria-labelledby",
  "aria-describedby",
  "aria-controls",
  "aria-owns",
  "aria-activedescendant",
  "aria-details",
  "aria-errormessage",
  "headers",
  "list",
];

export function uniqueIds(html: string, suffix: string): string {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const radios = new Set(
    [...html.matchAll(/<input\b[^>]*>/g)]
      .map((m) => m[0])
      .filter((tag) => /\stype="radio"/.test(tag))
      .map((tag) => tag.match(/\sname="([^"]+)"/)?.[1])
      .filter((n): n is string => Boolean(n)),
  );
  if (ids.size === 0 && radios.size === 0) return html;
  const re = (v: string) => `${v}-${suffix}`;
  let out = html.replace(/(\sid=")([^"]+)(")/g, (_, a, v, z) => `${a}${re(v)}${z}`);
  for (const ref of REFS)
    out = out.replace(
      new RegExp(`(\\s${ref}=")([^"]+)(")`, "g"),
      (_, a: string, v: string, z: string) =>
        `${a}${v
          .split(/\s+/)
          .map((t) => (ids.has(t) ? re(t) : t))
          .join(" ")}${z}`,
    );
  out = out.replace(/(\shref="#)([^"]+)(")/g, (m, a, v, z) =>
    ids.has(v) ? `${a}${re(v)}${z}` : m,
  );
  return out.replace(/<input\b[^>]*>/g, (tag) =>
    /\stype="radio"/.test(tag)
      ? tag.replace(/(\sname=")([^"]+)(")/, (_, a, v, z) => `${a}${re(v)}${z}`)
      : tag,
  );
}

// A named landmark (nav, aside, section, role=region...) must be the only one
// of its name on a page. A repeated example gets its placement added to that
// name, in the docs only: "Breadcrumb, bleu". `first` keeps the first copy as
// the component really renders it.
const LANDMARK =
  /<(?:nav|aside|section|form)\b[^>]*>|<[a-z][\w-]*\b[^>]*\srole="(?:region|navigation|complementary|search)"[^>]*>/g;

export function placeLandmarks(html: string, placement: string): string {
  return html.replace(LANDMARK, (tag) =>
    tag.replace(/(\saria-label=")([^"]+)(")/, (_, a, v, z) => `${a}${v}, ${placement}${z}`),
  );
}
