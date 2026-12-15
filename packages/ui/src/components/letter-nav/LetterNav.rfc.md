# RFC: LetterNav

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** navigation
> **Manifest entry:** letter-nav

## 1. Summary

The glossary starts with a row of letters that jump to each group. LetterNav is that row.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.glossary-jumper` and `.glossary-jumper-link` (`styles.css` 1768-1801), `GlossaryList` (`glossary.jsx` 81-85).

## 3. API design

Props are in `contract.json`. An item without `href` is a letter with no entry. The sticky position and the line below the row stay in the product.

## 4. Accessibility commitment

A named nav with a list of native links, each named Jump to and its letter through `aria-label`, which contains the visible letter.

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

Choices made by the agent under that delegation, open to review: dim letters for the mute ones of the site, so that a letter without an entry can be the mute one, no box around that letter, and no tint on hover.
