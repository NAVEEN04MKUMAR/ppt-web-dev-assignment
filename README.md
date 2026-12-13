# Web Development Assignments (PW Skills)

Question-and-answer study notes from a web development course: HTML, CSS, responsive design,
JavaScript (ES6, async, OOP), React and Node.js/Express/MongoDB, plus a small DOM events exercise.

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)

## Overview

Each assignment is a set of 10 questions: interview-style theory questions and small coding tasks.
This repository contains my written answers to the theory questions, kept as Markdown so they can be
read directly on GitHub and used as revision notes.

- Theory answers are my own, cleaned up and corrected where they were wrong or unclear.
- Questions that were left unanswered in the original submission and later answered during the cleanup
  are marked **(added later)** in each file.
- Coding tasks that were not submitted are listed as **Not submitted** rather than removed, so the
  file shows the full assignment honestly.

## Topic index

| # | File | Topics | Theory answered | Coding tasks |
| --- | --- | --- | --- | --- |
| 1 | [HTML fundamentals](assignments/01-html-fundamentals.md) | doctype, semantic tags, tags vs elements, HTML5, `<figure>`, attributes | 6 / 6 | 0 / 4 |
| 2 | [CSS box model and layout](assignments/02-css-box-model-and-layout.md) | box model, selectors, vw/vh, display, `box-sizing`, `z-index`, Grid vs Flexbox, positioning | 8 / 8 (4 added later) | 0 / 2 |
| 3 | [Responsive design and media queries](assignments/03-responsive-design-media-queries.md) | media queries, breakpoints, print styles, orientation | 5 / 5 | 0 / 5 |
| 4 | [JavaScript and ES6 fundamentals](assignments/04-javascript-es6-fundamentals.md) | hoisting, TDZ, `var`/`let`/`const`, ES6 features, destructuring, spread | 10 / 10 | - |
| 5 | [Asynchronous JavaScript](assignments/05-asynchronous-javascript.md) | sync vs async, Web APIs, timers, callbacks, promises, async/await, fetch | 10 / 10 (3 added later) | - |
| 6 | [OOP in JavaScript](assignments/06-oop-in-javascript.md) | constructors, `this`, call/apply/bind, abstraction, polymorphism, inheritance, encapsulation, classes, `super` | 10 / 10 (2 added later) | - |
| 7 | [DOM projects](assignments/07-dom-projects.md) | quiz, clock, GitHub finder, product listing, cart, todo app | - | 0 / 10 |
| 8 | [React fundamentals](assignments/08-react-fundamentals.md) | Virtual DOM, components, class vs function, lifecycle, prop drilling | 7 / 7 | 0 / 3 |
| 9 | [React hooks and rendering](assignments/09-react-hooks-and-rendering.md) | hooks, `useState`, data flow, `key`, fragments, conditional rendering | 7 / 7 (4 added later) | 0 / 3 |
| 10 | [Node.js, Express and MongoDB](assignments/10-nodejs-express-mongodb.md) | middleware, Express, REST, MongoDB, Mongoose | 5 / 5 | 0 / 5 |

## Project structure

```text
ppt-web-dev-assignment/
├── assignments/       # one Markdown file per assignment (questions + answers)
├── dom-practice/      # small DOM events exercise
│   ├── index.html
│   └── script.js
└── README.md
```

## Running the DOM exercise

No build step or dependencies. Open `dom-practice/index.html` in a browser:

- hover over the heading to show a greeting below it (`mouseenter` event);
- click the button to change its text and style (`click` event).

## What I learned

- Semantic HTML, the CSS box model and modern layout with Flexbox, Grid and media queries.
- How JavaScript executes code: hoisting, scope, the TDZ, the event loop and asynchronous patterns.
- Object-oriented JavaScript with prototypes and classes, and how `this` is bound.
- React's component model, the Virtual DOM, hooks and one-way data flow.
- How Express middleware, REST APIs and Mongoose fit together on the backend.

## Possible improvements

- Implement the coding tasks (quiz app, todo app, GitHub user finder, Express APIs) as separate runnable projects.
- Add small runnable snippets for the JavaScript answers.
