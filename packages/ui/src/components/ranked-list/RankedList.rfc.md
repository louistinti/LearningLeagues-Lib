# RFC: RankedList

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** ranked-list

## 1. Summary

The quiz ends with the five roles in order, each with a bar. RankedList holds
that pattern for any ranking.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `QzResult` (`quiz-app.jsx:138-153`) and
`.qz-rank*` (`quiz.css:294-334`).

## 3. API design

Props are in `contract.json`. The caller sorts, gives `max` and writes
`valueText`. The bar is an SVG rect sized by its width attribute, as in
ProgressBar.

## 4. Accessibility commitment

A named ordered list. Bars and icons are hidden, and each row reads its
position, label and value.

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

Choices made by the agent under that delegation, open to review: under 768
pixels the bar and the value move under the label, where the site hides the bar,
and that width is the component's own (a container query), so the list also fits
a narrow card on a wide screen; it is 4 pixels high, as in ProgressBar, for the
6 of the site; the other bars are full `fg-mute`, where the site fades them to
45 percent, under the 3:1 contrast of a drawing; no entry animation and no
filter on the icons.
