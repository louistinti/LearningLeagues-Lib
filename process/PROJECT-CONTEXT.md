# PROJECT-CONTEXT

Tool-agnostic context. Rules live in `AGENTS.md`; this file survives a change of
AI tooling.

## Mission

Stand up an AI-first component library ("the machine" described by the
SYSTEM-BLUEPRINT) for LearningLeagues: design tokens flowing one way from Figma,
executable quality gates, an RFC-gated component circuit, and a product-adoption
playbook. Replace the hand-written per-page CSS of the LearningLeagues site with
library components, without visual regression.

## Team

| Role                                    | Person           |
| --------------------------------------- | ---------------- |
| Design lead / owner of every human lock | Louis Tinthilier |
| Agents                                  | AI sessions      |

Single-human team: Louis holds priority, arbitration, reviews, merges and every
approval label.

## Products (consumers)

| Product              | Repository                              | Notes                                             |
| -------------------- | --------------------------------------- | ------------------------------------------------- |
| LearningLeagues site | `github.com/louistinti/LearningLeagues` | Static, buildless (JSX via in-browser transform). |

## Design source

| Item  | Value                                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------ |
| Tool  | Figma (variables, read through the MCP / plugin API — the Variables REST API needs an Enterprise plan) |
| File  | `Lib` — key `6zp7CvEjdiFXzwh6ZGGwB8`                                                                   |
| Owner | Louis Tinthilier                                                                                       |

Component documentation pages (since 2026-09-11): one Figma page per
component, named `Docs / <Component>`, in the 8-block skeleton — anatomy
(bound variables, no redlines), states, golden rules, contents & examples,
how to use, API & behaviours (each rule tagged by what enforces it: TOKEN /
TEST / GATE / HUMAN), accessibility, out of scope. The flow is one-way, like
tokens: Louis writes the page BEFORE a component's RFC; the RFC-generation
prompt imports it once into the contract (`docsNode` records the page); later
changes go through an RFC §7 follow-up, never a live sync. For a component
that predates the convention the page is generated FROM the contract as a
rendering (Button: `Docs / Button`, node 54:3, 2026-09-11).

Addendum 2026-09-16 (Louis): the page is optional. The rules may instead
be arbitrated in session and recorded verbatim in the RFC's §7 — the contract
is the source either way after import. What stays mandatory is the Figma
component set (the design node), where visual values are arbitrated. A usage
analysis of the consuming product comes BEFORE any page or RFC, because it
can conclude that a candidate is not a component at all
(`process/archives/2026-09-16-mono-label-usage-analysis.md`).

Addendum 2026-12-15 (Louis): « pars en full autonomie. Le but est de faire
toute la librairie, pas sur figma mais de l'avoir rdy en dev / token et
composant pour l'IA ». The components added from that day on are code-first:
no Figma component set; their contract says `"designSource": "code"`, and
`pnpm promote` accepts it (Louis, same day: « ok pour la promotion sans
Figma »). Their values are the
existing tokens, read against the site's own CSS. Tokens themselves still come
from Figma only: nothing here opens a second way to write one.

The Figma variables were bootstrapped ONCE from the site's historical
`styles.css` values (code → Figma, a one-time seeding, 2026-08-12). From that
point on the flow is strictly Figma → code; the historical CSS is reference,
not source.

Constraint (verified 2026-08-12): the Figma plan allows **one mode per
variable collection** (`addMode` throws "Limited to 1 modes only"). The accent
axis is therefore modeled as the `Primitives/accent/*` variables; the
transform stage of the token pipeline emits the `[data-accent]` CSS blocks
from them. If the plan ever gains multi-mode, revisit — do not half-migrate.
(The density axis, originally modeled the same way as an explicit variable
pair, was removed 2026-08-30 — every product page measured `compact`; the base
unit survives as the plain `Spacing/s` = 8 token.)

Seeded inventory: Primitives 32 / Semantic 18 (aliases only) / Spacing 12 /
Layout 7 / Typography 3 — 72 variables, every one carrying WEB code syntax in
the `--ll-*` namespace — plus text styles (`type/*`) and 1 effect style
(`shadow/lg`).

Arbitration (Louis, 2026-08-12): the seeded `type/eyebrow` text style was
deleted in Figma — one mono utility style is enough; the eyebrow treatment
(uppercase, wide tracking) is a usage of `type/meta`-family typography, not a
separate style. The site's `.eyebrow` pattern is therefore a candidate design
gap to list in the first RFC that needs it, not a token. (Resolved: the Eyebrow component, RFC 2026-09-16, exported 2026-09-21.)

## Design language ("Hextech editorial")

- Single dark palette; no light mode by design.
- Fonts: EB Garamond (display/serif), Inter (body), JetBrains Mono (meta/mono).
- Square corners, 1px rules, corner-bracket ornaments, 8px spacing ladder.
- Theming axis: accent (`ambre`, `bleu`, `rouge`, `violet`, `jade` — the five
  role guides map onto them; `or` removed as an axis value 2026-08-30, gold
  living on as the challenger tier colour and the `gold-soft` alpha). The
  density axis was removed 2026-08-30 (see the mode-constraint note above).

## Workspace layout

Sibling checkouts under one parent directory:

- `LearningLeagues/` — the consuming product (never touched outside an explicit
  product-integration mission).
- `LearningLeagues-Lib/` — this repository.

## Deadline

None fixed. Throughput is bounded by human review attention, not calendar.
