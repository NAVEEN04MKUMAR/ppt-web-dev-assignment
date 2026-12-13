# Assignment 2 - CSS Box Model and Layout

**Topics:** box model, selectors, viewport units, display types, `box-sizing`, `z-index`, Grid vs Flexbox, positioning.

**Status:** the original submission was marked "uncompleted" (Q8-Q10), and Q1-Q3 had no answer either.
Short answers for Q1-Q3 and Q8 were added during the repository cleanup and are marked *(added later)*.
Coding tasks Q9 and Q10 were not submitted.

---

## Q1. What is the box model in CSS? *(added later)*

Every element is rendered as a rectangular box made of four layers, from inside out:

1. **Content** - the text or image; sized by `width` / `height`.
2. **Padding** - space between the content and the border.
3. **Border** - the line around the padding.
4. **Margin** - transparent space outside the border that separates the element from others.

With the default `box-sizing: content-box`, the rendered width is
`width + padding-left + padding-right + border-left + border-right` (margin is outside the box).

## Q2. What are the different types of selectors in CSS and their advantages? *(added later)*

| Selector | Example | Selects |
| --- | --- | --- |
| Universal | `*` | every element |
| Type | `p` | all `<p>` elements |
| Class | `.card` | elements with `class="card"` |
| ID | `#header` | the element with `id="header"` |
| Attribute | `input[type="email"]` | elements with a matching attribute |
| Descendant / child | `nav a`, `ul > li` | elements nested inside others |
| Sibling | `h2 + p`, `h2 ~ p` | adjacent / following siblings |
| Pseudo-class | `a:hover`, `li:nth-child(2)` | elements in a given state or position |
| Pseudo-element | `p::first-line`, `::before` | a part of an element |
| Grouping | `h1, h2` | several selectors with one rule |

Advantages: styles can be targeted precisely without extra markup, rules can be reused (classes),
state-based styling needs no JavaScript (pseudo-classes), and specificity gives predictable overrides.

## Q3. What are vw / vh? *(added later)*

Viewport-relative length units. `1vw` is 1% of the viewport width and `1vh` is 1% of the viewport height.
For example `height: 100vh` makes an element exactly as tall as the browser window, which is useful for
full-screen hero sections and fluid typography.

## Q4. What is the difference between inline, inline-block and block?

1. **Inline** - flows within a line of text and does not start on a new line. `width` and `height` are
   ignored, and vertical margin/padding does not push surrounding lines away. Examples: `<span>`, `<a>`.
2. **Inline-block** - sits in the line like inline content, but respects `width`, `height`, padding and margin.
3. **Block** - starts on a new line and takes the full available width by default. Examples: `<div>`, `<p>`.

## Q5. How is `border-box` different from `content-box`?

1. **`content-box`** (default): `width` and `height` apply to the content only; padding and border are added on top.
2. **`border-box`**: `width` and `height` include the content, padding and border, so the element keeps the size you set.

```css
.box { width: 200px; padding: 20px; border: 5px solid; }
/* content-box: rendered width = 200 + 40 + 10 = 250px */
/* border-box:  rendered width = 200px (content shrinks to 150px) */
```

## Q6. What is `z-index` and how does it function?

`z-index` controls the stacking order of overlapping elements along the z-axis.
An element with a higher `z-index` appears on top of elements with a lower value.
It only applies to positioned elements (`position` other than `static`) and to flex/grid items, and it
is compared within the same *stacking context*.

## Q7. What are Grid and Flexbox and what is the difference between them?

- **Flexbox** is a **one-dimensional** layout system: it arranges items along a single axis (a row *or* a
  column) and is ideal for aligning and distributing items inside a component (navbars, button groups, cards in a row).
- **Grid** is a **two-dimensional** layout system: it controls rows *and* columns at the same time and is
  ideal for page layouts and complex structures.

Rule of thumb: use Grid when you need a layout with multiple rows and columns, and Flexbox when you need
to align items along one axis. They are often combined.

## Q8. Difference between absolute, relative, sticky and fixed position *(added later)*

- **`relative`** - the element stays in normal flow and is offset from its *own* original position by `top`/`left`/etc.
  It also becomes the containing block for absolutely positioned children.
- **`absolute`** - removed from normal flow; positioned relative to the nearest positioned ancestor (or the initial containing block).
- **`fixed`** - removed from normal flow; positioned relative to the viewport, so it stays in place while scrolling.
- **`sticky`** - behaves like `relative` until the scroll position reaches the given offset, then sticks like `fixed`
  within its parent.

```css
.card   { position: relative; }
.badge  { position: absolute; top: 8px; right: 8px; }   /* corner of .card */
.navbar { position: sticky; top: 0; }                   /* sticks when scrolled */
.chat   { position: fixed; bottom: 16px; right: 16px; } /* always visible */
```

## Q9. Build a periodic table layout

Not submitted (the reference image from the original assignment is not included).

## Q10. Build a responsive layout for desktop, tablet and mobile

Not submitted.
