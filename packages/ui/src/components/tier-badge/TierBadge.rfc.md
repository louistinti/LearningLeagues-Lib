# RFC: TierBadge

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** data-display
> **Manifest entry:** tier-badge

## 1. Summary

Ranks appear as a crest with a name in one place and as bare text in another.
TierBadge writes a rank the same way everywhere.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `TierDisplayPattern`
(`ds-patterns.jsx:66-93`, `.ds-tier-*` in `design-system.css:472-488`), the tier
swatches of the foundations page (`design-system.css:141-165`), and the tier
column of the ladder (`ds-patterns.jsx:130`), which is text only.

## 3. API design

Props are in `contract.json`. `sm` is one line, `lg` is the stacked tile. The
tile's frame and corner brackets stay with the page, which can put a Card around
it.

## 4. Accessibility commitment

The crest is hidden and the rank is always text. The tier colour paints the
crest only: iron and grandmaster are too dark to read as text.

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

Choices made by the agent under that delegation, open to review: the crest loses
its central dot, and its inner hexagon at `sm`, where they would blur; the line
keeps the same weight at both sizes; the division is ignored for the three tiers
that have none.
