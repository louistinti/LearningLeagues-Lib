# RFC: TextField

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** input
> **Manifest entry:** text-field

## 1. Summary

The design system page shows a text input and a search input, drawn in CSS and
never shipped in a page. TextField is that recipe as a real field: label, help,
error, one line or several.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `InputsShowcase` (`ds-components.jsx`
106-153) and `.ds-input` (`design-system.css` 328-346). No product page has a
text field today.

## 3. API design

Props are in `contract.json`. `onChange` gives the text, not the event. With
`multiline` the control is a textarea. `type="search"` renders the library's
Icon.

## 4. Accessibility commitment

A real `<label for>`. The error, then the help, through `aria-describedby`;
`aria-invalid` in error. The word "Error:" and the word "(required)" are
written out. The border is `fg-mute`, above the 3:1 asked for a control.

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

- The value is set in type/body-sm (Inter 14). The site uses JetBrains Mono at 13, which is no text style of the library.
- The border is `fg-mute` where the site uses `border`, which is 1.5:1.
- Up to 768 pixels wide the control's text takes `--ll-s-2` (16), a spacing step, because iOS zooms the page on any control under 16 pixels and the type styles stop at 15. A type token of 16 would be the clean home for it. A phone in landscape can be wider than 768 and still zoom.
- The browser's clear cross and number arrows are removed: the first exists in some browsers only and cannot be reached with the keyboard, the second are under 24 pixels.
- The label is `fg-dim`, as the Eyebrow, not the `fg-mute` of the site. "(required)" and "Error:" are English and cannot be changed by a prop.
