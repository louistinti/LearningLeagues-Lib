# RFC: Switch

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** input
> **Manifest entry:** switch

## 1. Summary

The design system page shows a toggle drawn in CSS, with no control behind it.
Switch is that drawing on a native checkbox with `role="switch"`, for settings
that apply at once.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: "Mode compétition" in `InputsShowcase`
(`ds-components.jsx` 146-151) and `.ds-toggle` (`design-system.css` 356-360).
No product page has a toggle today.

## 3. API design

Props are in `contract.json`. `onChange` gives the new state.

## 4. Accessibility commitment

A native checkbox with the switch role, named by its label. On and off differ by
the position of the thumb as well as by colour.

## 5. Known limitations

<!-- HUMAN ONLY. -->

## 6. Ratification checklist

<!-- HUMAN ONLY. -->

- [ ] Gates pass (conformity, accessibility, token lint, contrast)
- [ ] Design sign-off (design lead)
- [ ] Product adoption clear (consuming side)
- [ ] Implementation approach reviewed

## 7. Arbitration log

| Date       | Question (as asked)                          | Decision (verbatim)                                                                                                                         | Decided by       |
| ---------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 2026-12-15 | Scope and method for the rest of the library | « pars en full autonomie. Le but est de faire toute la librairie, pas sur figma mais de l'avoir rdy en dev / token et composant pour l'IA » | Louis Tinthilier |

Choices made by the agent under that delegation, open to review:

- The track is 40 by 24 pixels (`s-5`, `s-3`) for the 36 by 16 of the site: 16 is under the 24 pixel minimum target of WCAG 2.2.
- The track keeps the `bg` colour when on. The site tints it with 18% of the accent, a colour no token holds.
