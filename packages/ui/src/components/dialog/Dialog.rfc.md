# RFC: Dialog

> **Status:** approved
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** native `<dialog>`
> **Category:** layout
> **Manifest entry:** dialog

## 1. Summary

The Fundamentals page has an overlay and a drawer. Neither takes the focus,
keeps it or gives it back, and neither is announced as a dialog. Dialog does
both shapes on the native element.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `InCardOverlay`
(`fundamentals-cards.jsx` 108-196) with `.ft-overlay*` (`fundamentals.css`
72-104): 78% background, 26px brackets, up to 940px wide; the drawer
(`fundamentals-graph.jsx` 176-230) with `.ft-drawer*` (183-196): 360px, full
height, left border.

## 3. API design

Props are in `contract.json`. `open` and `onClose` are required: the parent owns
the state. The component renders nothing when closed.

## 4. Accessibility commitment

`showModal` makes the page inert and keeps Tab inside. Focus enters on the close
button, or on a child with `autoFocus`, and returns to the opener. Escape, the
close button and a press that starts and ends on the backdrop close. Checked in
Chromium: focus in, Tab, Escape, return, backdrop, drag from inside.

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

Choices made by the agent under that delegation, open to review: 640 pixels for the centred window (the site's 940 holds a two-column drawing);
the title in `type/h2`; a backdrop of the page colour at 75%, from
`opacity/ornament`, without the blur; dashed rules between head, body and
footer; the opener is read while rendering, behind a server guard, because an
`autoFocus` child takes the focus before any effect runs.

Added when the site adopted the library (2026-12-15): `size="lg"` (960 pixels) for a window with two columns. The page had to keep
its own markup without it.
