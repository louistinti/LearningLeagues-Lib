# RFC: Notice

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** feedback
> **Manifest entry:** notice

## 1. Summary

A product message: saved, failed, out of date. It was missing: an agent that
built a page with the catalogue alone found no component for "Settings saved",
and Callout is reserved for lesson content.

## 2. Product usage analysis

None on LearningLeagues `c45e820`, which has no account and no saved form. The
need comes with the form components. Closest element today: the
`ErrorBoundary` text in `components.jsx`.

## 3. API design

Props are in `contract.json`. The page decides when it appears and disappears.

## 4. Accessibility commitment

Role `status`, or `alert` for an error. The tone is written as a hidden word and
shown by an icon and an edge, never by colour alone.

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

Choices made by the agent under that delegation, open to review: the component
itself, its four tones and its name.
