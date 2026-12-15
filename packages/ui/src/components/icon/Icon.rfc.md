# RFC: Icon

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** icon

## 1. Summary

The site repeats the same arrow as inline SVG and shows ten icons in its design
system page. Icon holds those drawings plus the few that the other components
need, on one grid and one stroke.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: ten specimens in `IconGrid`
(`ds-foundations.jsx`), and inline arrows in `components.jsx`, `landing.jsx` and
`quiz-app.jsx`.

## 3. API design

Props are in `contract.json`. Sizes are the ladder steps 12, 16 and 24. The
stroke follows the text colour.

## 4. Accessibility commitment

Hidden by default. A `label` gives it the role and name of an image. Never
focusable.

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

Choices made by the agent under that delegation, open to review: the name list,
the 1.5 stroke (the showcase draws at 1.2, too thin at 16 pixels) and the three
sizes.
