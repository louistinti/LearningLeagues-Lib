# RFC: SelectField

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** input
> **Manifest entry:** select-field

## 1. Summary

The design system page shows a select with the same chrome as its text input, and
no arrow. SelectField is that recipe on a native select, with a chevron, a help
text and an error.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: "Rôle principal" in `InputsShowcase`
(`ds-components.jsx` 122-132) and `.ds-input select` (`design-system.css`
330-344). No product page has a select today.

## 3. API design

Props are in `contract.json`. `onChange` gives the value, not the event. A
`placeholder` becomes a first option that cannot be picked.

## 4. Accessibility commitment

A native select named by a real `<label for>`. The error, then the help, through
`aria-describedby`; `aria-invalid` in error. The chevron is hidden and lets
clicks through.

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

Choices made by the agent under that delegation, open to review:

- The list stays native: phones show their own picker and the keyboard works everywhere. Its options take the `surface` and `fg` colours where the browser allows it.
- Same type, border and label choices as TextField.
- Up to 768 pixels wide the control's text takes `--ll-s-2` (16), a spacing step, because iOS zooms the page on any control under 16 pixels and the type styles stop at 15. A type token of 16 would be the clean home for it. A phone in landscape can be wider than 768 and still zoom.
