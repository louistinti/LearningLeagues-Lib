# RFC: DataTable

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** data-table

## 1. Summary

The site has two tables with separate CSS: the ladder and the matchups.
DataTable is one framed table with headers, a caption line and an optional
highlighted row.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `LeaderboardPattern`
(`ds-patterns.jsx:104-137`, `.ds-lb-*` in `design-system.css:494-528`) and
`.matchup-table` (`role-sections.jsx:365-381`, `styles.css:1032-1073`) on the
five role pages.

## 3. API design

Props are in `contract.json`. Columns describe the cells and rows hold them by
key. It does not sort: the caller orders the rows.

## 4. Accessibility commitment

A native table with a caption and scoped headers. The frame becomes a named
region and a tab stop only while the table overflows, measured with a
ResizeObserver. The highlighted row writes "You" after its name.

## 5. Known limitations

<!-- HUMAN ONLY. -->

## 6. Ratification checklist

<!-- HUMAN ONLY. -->

- [x] Gates pass (conformity, accessibility, token lint, contrast)
- [x] Design sign-off (design lead)
- [x] Product adoption clear (consuming side)
- [x] Implementation approach reviewed

## 7. Arbitration log

| Date       | Question (as asked)                                                                                                                                                                                                                                                                                                                              | Decision (verbatim)                                                                                                                         | Decided by       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 2026-12-15 | Scope and method for the rest of the library                                                                                                                                                                                                                                                                                                     | « pars en full autonomie. Le but est de faire toute la librairie, pas sur figma mais de l'avoir rdy en dev / token et composant pour l'IA » | Louis Tinthilier |
| 2026-12-15 | Ratification after the site went live on the library (site `main` 4a4ff02) — « Si tout te va, réponds « j'approuve les 22 composants » : je note ton accord dans leurs fiches et je les promeus. Sinon, dis-moi ce qui cloche et je corrige. » [sent with the live site and the component registry to look at, and the table of what is adopted] | « go » [taken as the approval of the 22 adopted components: RFC `approved`, §6 ticked, promotion to `stable`]                               | Louis Tinthilier |

Choices made by the agent under that delegation, open to review: the matchup
table scrolls on phones instead of turning into cards, so it stays a table for
screen readers; text columns keep at least 128 pixels; row headers use `type/h3`
(22 pixels) for the 16 pixel serif of the site, which no text style holds;
figures use `type/meta` (11 pixels) for the 13 of the site.

Added when the site adopted the library (2026-12-15): `stacked`. The page had to keep
its own markup without it.
