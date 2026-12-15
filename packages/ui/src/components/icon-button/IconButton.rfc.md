# RFC: IconButton

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** action
> **Manifest entry:** icon-button

## 1. Summary

The site has several square buttons that show only an icon, each with its own CSS
and size. IconButton is the one recipe, with a required label.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: the close button of the Fundamentals
overlay and drawer (`.ft-close`, 34 pixels, 44 on phones) and the menu button
(`.nav-burger`, `components.jsx`).

## 3. API design

Props are in `contract.json`. It renders the library's Icon. With `href` it is a
link, as Button does.

## 4. Accessibility commitment

A native button or link, named by the required `label`. 40 pixels square.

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

Choices made by the agent under that delegation, open to review: one size, 40
pixels (`s-5`), for the 34 and 44 the site uses today.

Added when the site adopted the library (2026-12-15): `expanded`. The page had to keep
its own markup without it.
