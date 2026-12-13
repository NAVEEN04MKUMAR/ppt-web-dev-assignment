# Assignment 3 - Responsive Design and Media Queries

**Topics:** media queries, breakpoints, print styles, the `orientation` feature.

**Status:** theory questions Q1-Q5 answered. The coding tasks Q6-Q10 (landing page clone, image gallery,
dark/light info section, responsive footer, student dashboard table) were marked "not completed" in the
original submission and are not included.

---

## Q1. What is a media query in CSS and what is its purpose?

A media query applies CSS rules only when the device or viewport matches certain conditions, such as
screen width, orientation or resolution. It lets one stylesheet adapt the layout to phones, tablets and
desktops.

```css
body {
  font-size: 16px;
}

@media (max-width: 600px) {
  body {
    font-size: 14px; /* smaller text on narrow screens */
  }
}
```

## Q2. How do you define a media query in CSS?

```css
@media mediaType and (mediaFeature) {
  /* CSS rules applied when the conditions are met */
}
```

- `@media` - starts the media query.
- `mediaType` (optional) - `screen`, `print` or `all`.
- `mediaFeature` - the condition, e.g. `(max-width: 768px)`, `(orientation: landscape)`, `(min-resolution: 2dppx)`.

Conditions can be combined with `and`, separated by commas (meaning "or"), or negated with `not`.

## Q3. Explain breakpoints in responsive web design and how they are used in media queries

A breakpoint is a viewport width at which the layout changes.

1. **Identify breakpoints** - find the widths where the design stops working well (commonly around phone,
   tablet and desktop sizes).
2. **Write media queries** - one query per breakpoint, describing a range of widths.
3. **Apply styles** - inside each query, adjust font sizes, spacing, column counts, or show/hide elements.

```css
.container {
  width: 80%;
  margin: 0 auto;
}

@media screen and (max-width: 768px) {
  .container {
    width: 90%;
  }
}

@media screen and (max-width: 480px) {
  .container {
    width: 100%;
  }
}
```

## Q4. What is the purpose of using media queries for print media?

`@media print { ... }` defines styles used only when the page is printed (or saved as PDF):

- **Optimised layout** - adjust margins and spacing for paper.
- **Less clutter** - hide navigation, ads, buttons and other screen-only elements.
- **Readable text** - adjust font sizes, line height and colours (e.g. black text on white).
- **Page breaks** - control breaks with `break-before`, `break-after` and `break-inside`.

```css
@media print {
  nav, .ads, button { display: none; }
  body { color: #000; background: #fff; }
}
```

## Q5. What is the purpose of the `orientation` media feature?

It applies styles based on the viewport's orientation:

- `portrait` - the viewport is taller than it is wide (a phone held upright).
- `landscape` - the viewport is wider than it is tall (a phone turned sideways, most desktops).

```css
@media (orientation: portrait) {
  body {
    font-size: 16px;
  }
}

@media (orientation: landscape) {
  body {
    font-size: 14px;
  }
}
```

## Q6-Q10. Coding tasks

Not completed in the original submission:

- **Q6** - responsive one-page landing page with an HTML video, modelled on a card-product landing page.
- **Q7** - image gallery with CSS Grid: several images per row on large screens, one column on small screens.
- **Q8** - information section that uses dark mode on large screens and light mode on small screens.
- **Q9** - responsive footer.
- **Q10** - student dashboard whose details table scrolls internally on small screens.
