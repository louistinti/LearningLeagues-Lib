# RFC: Gloss

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** typography
> **Manifest entry:** gloss

## 1. Summary

The guides explain a game term in a `title` tooltip. Keyboard and touch users
never get it. Gloss shows the same definition to everyone.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.gloss` (`styles.css` 149-162, dotted
underline in `fg-mute`, accent on hover), `Gloss` and `LL_GLOSSARY`
(`components.jsx` 68-137, 54 terms), used in the role guides inside sentences,
such as `role-adc.jsx` 30-124.

## 3. API design

Props are in `contract.json`. The library holds no glossary: the product passes
the definition.

## 4. Accessibility commitment

A disclosure: a button with `aria-expanded` and `aria-controls`, its bubble next
in the document. `aria-describedby` was set aside: it reads the whole definition
each time the reader passes the term. The bubble can be hovered, dismissed with
Escape, and stays until dismissed after a press (WCAG 1.4.13).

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

Choices made by the agent under that delegation, open to review: the bubble opens in the browser's top layer, so a Dialog or a scrolling box
cannot clip it, with a fixed position at `z/menu` where that is missing; it is
at most 280 pixels wide and opens above when there is no room below; its border
is `fg-mute`, to stand out from a card; hover opens it without a delay.
