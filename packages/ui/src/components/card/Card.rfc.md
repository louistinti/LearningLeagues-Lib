# RFC: Card

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** layout
> **Manifest entry:** card

## 1. Summary

The site draws the same framed surface eight times, each with its own padding,
brackets and footer. Card is that surface once: a lesson, a role, a skill, a
champion, an exercise or a plain panel.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.phase-card` (`styles.css` 438-462,
24px padding, 28px brackets), `.skill` (688-726, 32px padding, 22px bracket),
`.champ-card` (929-991, full-bleed portrait, dashed footer), `.exercise`
(1216-1223, 2px accent rail), `.role-card` (1565-1647) and `.ft-card`
(`fundamentals.css` 43-69), both clickable, with four brackets and an accent
border on hover; `.ds-lesson-card` and `.ds-border-corners`
(`design-system.css` 271-275, 464-469, 14px brackets).

## 3. API design

Props are in `contract.json`. `title` is required by the type with `href` or
`onClick`. Without `href`, `onClick` makes the title a button: `.ft-card` opens
an overlay.

## 4. Accessibility commitment

The title holds the one control and its pseudo-element covers the card, so the
accessible name stays the title. The focus ring follows that surface. Controls in
the body and the footer stay reachable above it.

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

Choices made by the agent under that delegation, open to review: one bracket size, 22 pixels (`s-275`), for the 12 to 28 the site uses; one
padding, 24 pixels; on hover and when current, the border takes 45% of the
accent, as `.ft-card` does, so the full-accent brackets still read on it; the
site's lift, glow and pulse on hover are left out; the centred layout of
`.role-card` is not covered.

Added when the site adopted the library (2026-12-15): `align="center"` and `external`. The page had to keep
its own markup without it.
