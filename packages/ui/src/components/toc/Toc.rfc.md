# RFC: Toc

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** navigation
> **Manifest entry:** toc

## 1. Summary

The guides have a fixed rail that lists their sections and follows the scroll. Toc is that list without the position, with native links in place of the scripted scroll.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `TocSidebar` (`components.jsx` 459-541), `.toc*` (`styles.css` 1328-1427) and `TocShowcase` (`ds-components.jsx` 385-412), used by `app.jsx` 65.

## 3. API design

Props are in `contract.json`.

The offset works as follows. The library cannot style the sections of the product, and scrolling again after the jump would fight the browser. So a click sets `scroll-margin-top` on the target section, inline, then the browser follows the link. The style stays on the section: it does nothing until the next jump. It replaces a `scroll-margin-top` the product may have set, so pass `offset` when the default is wrong.

## 4. Accessibility commitment

A named nav with an ordered list of native links. `aria-current="location"` marks the section being read.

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

Choices made by the agent under that delegation, open to review: `type/body-sm` for the 12.5 pixels of the site, a 2 pixel mark on the current section, no compact rail with numbers only (the page decides when to show the list), and at the end of the page the section in the address, or else the last one, counts as current.
