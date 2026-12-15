# RFC: Tabs

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** navigation
> **Manifest entry:** tabs

## 1. Summary

The build section switches between archetypes with a strip of buttons. It has the tab roles but no panel, no arrow keys and no link between a tab and its content. Tabs is the same strip with the full pattern.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.archetype-switch` (`styles.css` 1279-1322), `SectionBuild` (`role-sections.jsx` 307-356) and `TabsShowcase` (`ds-components.jsx` 173-193).

## 3. API design

Props are in `contract.json`. `tag` renders the library Eyebrow. An unknown `value` opens the first tab.

## 4. Accessibility commitment

The WAI-ARIA tabs pattern with automatic activation. Every panel is in the page and can take the focus.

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

Choices made by the agent under that delegation, open to review: tabs stack in a narrow column as they do on phones on the site, because a scrolling strip hides the last labels; the Up and Down keys work while they are stacked. Labels use `type/h3` (22 pixels) for the 18 of the site, which no text style holds.
