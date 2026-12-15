# RFC: ErrorCard

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** error-card

## 1. Summary

Every role guide ends with its common mistakes: symptom, cause, fix. ErrorCard
is that template, usable outside the guides' grid.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `ErrorCard` (`components.jsx` 148-166),
rendered by `role-sections.jsx` 274, with `.errors-grid` and `.error-*`
(`styles.css` 839-920): 24px padding, 40px italic number from a CSS counter,
18px title, 12px accent labels, rows aligned by a subgrid.

## 3. API design

Props are in `contract.json`. The number is a prop, since the counter lived in
the page.

## 4. Accessibility commitment

A description list ties each label to its text. The number is hidden and outside
the heading.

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

Choices made by the agent under that delegation, open to review: the number in `type/h1-italic` (44 pixels) at full accent and the title in
`type/h3` (22 pixels), as in SectionHead; without the subgrid the three parts no
longer line up from one card to the next, only the cards do.

Added when the site adopted the library (2026-12-15): `alignRows`. The page had to keep
its own markup without it.
