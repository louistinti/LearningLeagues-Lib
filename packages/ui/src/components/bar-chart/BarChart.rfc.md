# RFC: BarChart

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** bar-chart

## 1. Summary

The design system page shows a bar chart with fixed data and inline styles.
BarChart takes real data and is readable without seeing it.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `BarChart` (`ds-components.jsx:269-296`)
and `.ds-bar-*` (`design-system.css:432-455`).

## 3. API design

Props are in `contract.json`. The scale starts at zero and ends on a round
number, or on `max`. The lengths are SVG attributes, with no inline style.

## 4. Accessibility commitment

The data is a visually hidden list named by `label`, and the drawing is hidden,
so nothing is read twice. Values are printed on the chart, with no tooltip.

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

Choices made by the agent under that delegation, open to review: values printed
above the bars, which the site does not do; no lighter cap on the bars; negative
values are drawn empty with their number kept; "No data" is the one text the
component writes itself.
