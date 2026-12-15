# RFC: EmptyState

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** feedback
> **Manifest entry:** empty-state

## 1. Summary

The design system page shows how an empty screen should look, and no product
page has it yet. EmptyState makes it a component: a drawing, a sentence, a way
out.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `EmptyStatePattern` (`ds-patterns.jsx`
157-176) with `.ds-empty*` (`design-system.css` 553-567): 180px drawing, 48px
padding, 40px gap, 28px title, 50 characters of text, stacked and centred under
768px.

## 3. API design

Props are in `contract.json`. The default drawing is the showcase's line sigil.

## 4. Accessibility commitment

The drawing is hidden. The title is a real heading. The only control is the
action the product passes.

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

Choices made by the agent under that delegation, open to review: the title in `type/h3` (22 pixels) for the showcase's 28, between two styles, to
stay under the section title; the breakpoint is read on the component's own
width, so it also stacks in a narrow column.
