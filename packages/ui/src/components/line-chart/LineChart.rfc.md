# RFC: LineChart

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** line-chart

## 1. Summary

The design system page shows an LP curve with fixed data. LineChart takes real
data and is readable without seeing it.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `LineChart` (`ds-components.jsx:298-330`)
and `.ds-line-*` (`design-system.css:457-459`).

## 3. API design

Props are in `contract.json`. The scale is chosen around the data unless `min`
and `max` are given. `unit` is written
once above the axis, as in BarChart, and both charts have the same height.

## 4. Accessibility commitment

The points are a visually hidden list named by `label`, and the drawing is
hidden, so nothing is read twice. The last value is printed beside the line.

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

Choices made by the agent under that delegation, open to review: values on the
vertical axis, which the site leaves out; point marks disappear past 24 points;
the middle axis label is dropped when the three are too long for a phone;
without `min` the scale does not start at zero.
