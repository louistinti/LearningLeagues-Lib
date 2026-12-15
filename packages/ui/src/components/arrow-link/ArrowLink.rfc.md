# RFC: ArrowLink

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** navigation
> **Manifest entry:** arrow-link

## 1. Summary

The site ends its cards with a small mono link and an arrow, written twice in CSS and with the arrow typed in the text. ArrowLink is that link, with a back and an external form.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.skill-link` (`styles.css` 713-724; `role-sections.jsx` 51, `ds-components.jsx` 92, 100 and 214, `ds-patterns.jsx` 48) and `.champ-link` (`styles.css` 983-991; `role-sections.jsx` 298).

## 3. API design

Props are in `contract.json`. The dashed line above the link on the site belongs to the card, so it is not here.

## 4. Accessibility commitment

A native link named by its words. `external` adds hidden text that announces the new tab.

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

Choices made by the agent under that delegation, open to review: an underline on hover in place of the gap that widens on the site (without motion it would jump), the external icon in place of the arrow, and `direction` ignored on an external link.
