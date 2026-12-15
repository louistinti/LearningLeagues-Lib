# RFC: DescriptionList

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** description-list

## 1. Summary

Runes, build paths and glossary entries are all a term with its text.
DescriptionList is the one recipe, in two densities.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.build-row`
(`role-sections.jsx:338,349`, `styles.css:1014-1029`) on the five role pages,
and `.glossary-entry` (`glossary.jsx:92`, `styles.css:1828-1862`).

## 3. API design

Props are in `contract.json`. `spec` is the build row and `glossary` the
glossary entry. The headings around them stay with the page.

## 4. Accessibility commitment

A native `dl` with one `div` per pair. Stacking on phones is CSS only.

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

Choices made by the agent under that delegation, open to review: term columns of
96 and 200 pixels, built from spacing steps, for the 90 and 200 of the site;
`spec` also stacks on phones, where the site keeps its two columns, and in any
container too narrow for both; the glossary term goes from 18 to 22 pixels
(`type/h3`).
