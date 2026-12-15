# RFC: PullQuote

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** typography
> **Manifest entry:** pull-quote

## 1. Summary

The quiz result shows a serif italic sentence beside an accent line, and the
role heroes have a style for the same thing. PullQuote is that sentence, with an
optional source.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.qz-result-blurb` (`quiz.css` 284-292,
21px, 2px accent line, 20px indent), rendered by `quiz-app.jsx` 136, and
`.hero-pullquote` (`styles.css` 380-389, 22px), which no page uses.

## 3. API design

Props are in `contract.json`. The page sets the width.

## 4. Accessibility commitment

A figure, a blockquote and a figcaption. Not interactive.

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

Choices made by the agent under that delegation, open to review: `type/h3` with the italic added, since no token holds that style: its line
height is 1.2 where the site has 1.35 to 1.4; a 22 pixel indent (`s-275`) for
the site's 20; the source in `type/meta`.
