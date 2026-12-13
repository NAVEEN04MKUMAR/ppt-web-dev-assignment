# Assignment 1 - HTML Fundamentals

**Topics:** doctype, semantic tags, tags vs elements, HTML5 features, `<figure>` vs `<img>`, attributes.

**Status:** theory questions answered (Q1-Q3, Q6, Q8, Q9). Coding tasks Q4, Q5, Q7 and Q10 were not submitted in this repo.

---

## Q1. Is `<!DOCTYPE html>` an HTML tag? If not, what is it and why do we use it?

It is **not** an HTML tag or element. It is a *document type declaration*: an instruction to the browser
about which version of HTML the document is written in. `<!DOCTYPE html>` is the HTML5 doctype.

Why we use it:

- It makes the browser render the page in **standards mode**. Without it, browsers fall back to
  "quirks mode", which emulates old, non-standard behaviour (for example a different box model).
- It must be the very first line of the document, before `<html>`.
- It keeps rendering consistent across browsers, so developers write to one standard.

## Q2. Explain semantic tags in HTML. Why do we need them?

Semantic tags describe the **meaning** of their content, not just its appearance. Both developers and
machines (browsers, search engines, screen readers) can understand the structure of the page.
This improves accessibility, SEO and readability of the code.

Examples:

1. `<header>` - introductory content of a page or section, typically a logo, title or navigation.
2. `<nav>` - a block of navigation links to other pages or sections.
3. `<main>` - the main, unique content of the page (only one per page).
4. `<section>` - a thematic grouping of content, usually with a heading.
5. `<article>` - self-contained content such as a blog post or news story.
6. `<figure>` - self-contained media (image, chart, code listing) referenced from the main content, optionally with `<figcaption>`.
7. `<footer>` - footer of a page or section: copyright, contact details, related links.

## Q3. Differentiate between HTML tags and elements

**HTML tags**

1. Tags are the markers written in angle brackets, e.g. `<p>` (opening tag) and `</p>` (closing tag).
2. They mark where an element starts and ends.
3. Attributes are written inside the opening tag.

**HTML elements**

1. An element is everything from the start tag to the end tag, **including** the content in between.
2. Example: `<p>Hello</p>` is one paragraph *element* made of two *tags* and the text "Hello".
3. Void elements such as `<img>` or `<br>` consist of a single tag and have no content.
4. Elements are the actual units of structure in the DOM.

## Q4. Build your resume using HTML only

Not submitted.

## Q5. Write HTML code that reproduces a given image

Not submitted (the reference image from the original assignment is not included).

## Q6. What are some of the advantages of HTML5 over its previous versions?

1. **Semantic elements** such as `<header>`, `<nav>`, `<article>`, `<section>`, `<footer>` give pages meaningful structure.
2. **Native audio and video** with `<audio>` and `<video>`, without plugins like Flash.
3. **`<canvas>`** (and inline SVG) for drawing graphics and animations with JavaScript.
4. **New form input types and validation**: `email`, `date`, `number`, `range`, `required`, `placeholder`, etc.
5. **Browser APIs** such as Web Storage (`localStorage`/`sessionStorage`), Geolocation and drag-and-drop.
6. A simple doctype (`<!DOCTYPE html>`) and cleaner, more structured markup overall.

## Q7. Create a simple music player using HTML only

Not submitted.

## Q8. What is the difference between the `<figure>` tag and the `<img>` tag?

**`<img>`**

1. A void (self-closing) element that embeds a single image.
2. Example: `<img src="image.jpg" alt="Description of the image">` - `alt` is required for accessibility.

**`<figure>`**

1. A container for self-contained content (image, illustration, diagram, code, video) that is referenced
   from the main content, optionally with a caption in `<figcaption>`.
2. Example:

```html
<figure>
  <img src="example.jpg" alt="A beautiful sunset">
  <figcaption>A beautiful sunset at the beach.</figcaption>
</figure>
```

## Q9. What is the difference between an HTML tag and an attribute? Give examples of global attributes

**Tag:** a markup marker that defines an element, e.g. `<p>This is a paragraph.</p>`.

**Attribute:** extra information about an element, written as `name="value"` inside the opening tag,
e.g. `<img src="example.jpg" alt="A beautiful sunset">`.

**Global attributes** can be used on any HTML element, for example:
`id`, `class`, `style`, `title`, `lang`, `dir`, `hidden`, `tabindex`, `contenteditable`, `draggable`
and custom `data-*` attributes.

## Q10. Write HTML code that reproduces a given image

Not submitted (the reference image from the original assignment is not included).
