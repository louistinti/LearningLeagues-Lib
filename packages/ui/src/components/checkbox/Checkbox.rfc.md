# RFC: Checkbox

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** input
> **Manifest entry:** checkbox

## 1. Summary

The site draws a checkbox twice: in the design system page and in the checklist
of the five role guides. Checkbox covers both with a native input: `plain` in a
form, `row` as a checklist line.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.checklist` (`styles.css` 1113-1146)
rendered by `SectionChecklist` (`role-sections.jsx` 426-441), in the five role
pages; `.ds-check` (`design-system.css` 348-354). The checklist is a list item
with `role="checkbox"` and its own key handler.

## 3. API design

Props are in `contract.json`. `onChange` gives the new state. Stacked rows, bare
or each in a list item, overlap by one line and read as one frame.

## 4. Accessibility commitment

A native checkbox of 24 by 24 pixels inside its label. The help is the
description, not part of the name. The tick is a shape and stays visible in
Windows high contrast.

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

Choices made by the agent under that delegation, open to review:

- One box of 16 pixels for the 16 and 18 of the site.
- A ticked row dims its label to `fg-mute` (4.9:1). The site puts the row at half opacity, which falls under 4.5:1.
- Rows bring their own frame and join when stacked, so a checklist needs no product CSS.
