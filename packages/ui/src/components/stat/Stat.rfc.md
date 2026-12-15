# RFC: Stat

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** stat

## 1. Summary

A large serif number with a label and a line of context, drawn twice on the site
with different sizes and orders.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: the win-rate demo
(`ds-components.jsx:250-256`, `.ds-stat-*` in `design-system.css:426-430`: 72
pixels, label under the number) and the strip of four
(`ds-patterns.jsx:139-156`, `.ds-stat-cell*` in `design-system.css:532-550`: 44
pixels, label above).

## 3. API design

Props are in `contract.json`. `md` is the strip's cell and `lg` the demo. No
frame, no padding and no strip component: the page owns the row.

## 4. Accessibility commitment

The label is first in the source at both sizes. A trend is a word and a triangle
as well as a colour.

## 5. Known limitations

<!-- HUMAN ONLY. -->

## 6. Ratification checklist

<!-- HUMAN ONLY. -->

- [ ] Gates pass (conformity, accessibility, token lint, contrast)
- [ ] Design sign-off (design lead)
- [ ] Product adoption clear (consuming side)
- [ ] Implementation approach reviewed

## 7. Arbitration log

| Date       | Question (as asked)                          | Decision (verbatim)                                                                                                                         | Decided by       |
| ---------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 2026-12-15 | Scope and method for the rest of the library | « pars en full autonomie. Le but est de faire toute la librairie, pas sur figma mais de l'avoir rdy en dev / token et composant pour l'IA » | Louis Tinthilier |

Choices made by the agent under that delegation, open to review: 64 pixels
(`type/display`) for the 72 of the site; `md` uses the metrics of
`type/h1-italic` set upright; the unit is accent italic at both sizes; `up` is
always green.
