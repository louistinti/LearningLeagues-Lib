# RFC: Menu

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** navigation
> **Manifest entry:** menu

## 1. Summary

The header has two lists that open from a button: the roles and the language. Each has its own code, neither has the arrow keys, and the language list cannot be used with a keyboard at all. Menu covers both.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `RolesDropdown` (`components.jsx` 234-278; `.nav-roles*`, `styles.css` 226-256) and `LangSwitcher` (`components.jsx` 411-457; `.lang-*`, `styles.css` 258-297), both also in `landing.jsx` 257 and 264.

## 3. API design

Props are in `contract.json`. An item with `href` is a link, an item with `value` is a choice. Without `value` the menu keeps the last choice itself.

## 4. Accessibility commitment

The WAI-ARIA menu button pattern, with typeahead. `label` is always the name of the button, so it has to contain the visible words.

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

Choices made by the agent under that delegation, open to review: one trigger without a border (the roles button has none, the language button has one), an accent and a line under the button when the current page is in the list, a check mark on the chosen item, sans labels everywhere (the language names are serif on the site), and no shadow.
