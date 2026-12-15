# RFC: Badge

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** badge

## 1. Summary

The site marks a difficulty, a result or a region with small bordered mono
labels, written twice with two sizes and two letter spacings. Badge is the one
recipe.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.ds-chip` and its three tones
(`design-system.css:368-378`, used in `ds-components.jsx:165-168`), `.pill` with
easy, playable and hard (`styles.css:1055-1064`, used in
`ds-components.jsx:162-164` and in the matchup table of the five role pages,
`role-sections.jsx:374`).

## 3. API design

Props are in `contract.json`. Five tones and two variants. `outline` is what the
site draws. `soft` uses the `-soft` tokens, which the site only uses on larger
blocks.

## 4. Accessibility commitment

Static text: no role, never focusable. The tone never carries the meaning alone.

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

Choices made by the agent under that delegation, open to review: one size (4 by
10 pixels of padding, the chip's) for the two on the site; 11 pixel `type/meta`
for the 10 of the site; `neutral` soft on `surface-2` and `warn` soft on
`accent-soft`, because neither tone has a soft token.

Changed after the first page built with the library: soft accent uses `surface-2`,
because `accent-soft` is gold whatever the accent of the page.
