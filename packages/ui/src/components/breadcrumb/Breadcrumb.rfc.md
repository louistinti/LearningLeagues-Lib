# RFC: Breadcrumb

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** navigation
> **Manifest entry:** breadcrumb

## 1. Summary

Every guide and the quiz show the path to the page above the title, as plain spans that screen readers get as one sentence. Breadcrumb is that line as a named list of links.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.breadcrumb` (`styles.css` 345-354), `Breadcrumb` (`components.jsx` 331-343) and its copy `QuizBreadcrumb` (`quiz-app.jsx` 17-27).

## 3. API design

Props are in `contract.json`. The last item is the current page, so the product never marks it.

## 4. Accessibility commitment

The WAI-ARIA breadcrumb pattern: a named nav, an ordered list, `aria-current="page"` on the last item, hidden separators.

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

Choices made by the agent under that delegation, open to review: the library chevron in place of the typed `›`, 11 pixels (`type/meta`) for the 12 of the site, the accent on hover (the site goes from mute to dim, which is hard to see), and the chevron kept at the end of a wrapped line.
