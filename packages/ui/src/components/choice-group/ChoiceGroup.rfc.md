# RFC: ChoiceGroup

> **Status:** draft
> **Author:** Claude (full-library session), under the design lead's delegation
> **Date:** 2026-12-15
> **Design node:** none (code-first, see §7)
> **Docs page:** no docs page, reported 2026-12-15
> **Base primitive:** none
> **Category:** input
> **Manifest entry:** choice-group

## 1. Summary

The quiz asks one question at a time and shows its answers as full-width rows.
ChoiceGroup is that list on native radios, with a second layout in cards.

## 2. Product usage analysis

Measured on LearningLeagues `c45e820`: `.qz-opt` (`quiz.css` 161-195) rendered by
`QzOptionRows` (`quiz-app.jsx` 88-105), and the cards layout left in the dead
`.qz-card-opt` rules (`quiz.css` 203-248). The answers are buttons with no state
for screen readers, and one rule styles hovered, focused and picked alike
(`quiz.css` 185-191).

## 3. API design

Props are in `contract.json`. `onChange` gives the value of the option. `markers`
draws A, B, C and binds no key: the quiz shortcuts stay in the product.

## 4. Accessibility commitment

A fieldset with the radiogroup role and a legend, around native radios. The role
lets the group carry `aria-invalid`. The radio covers its whole option. Picked,
hovered and focused look different.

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

- A diamond stands for the radio: the library has no round shape, and a square would read as a checkbox. The site's arrow on the right is dropped.
- Picked is the accent frame, the 2px bar and the filled diamond. Hovered is the raised surface and a brighter frame, with no accent. Focused is the standard ring around the option.
- The quiz moves to the next question on click. With radios the arrow keys pick as they move, so the quiz needs a Next button or must keep its own buttons.
- Cards keep the dashed rule and the display label of the dead rules, without their corner brackets and glow.
