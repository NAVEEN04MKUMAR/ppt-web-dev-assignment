# Assignment 8 - React Fundamentals

**Topics:** what React is, Virtual DOM, components, class vs function components, lifecycle, prop drilling.

**Status:** theory questions Q1-Q7 answered (Q3, Q4 and Q6 were corrected and completed during the
repository cleanup). Coding tasks Q8-Q10 were not submitted.

---

## Q1. What is React? What are its pros and cons?

React is an open-source JavaScript library for building user interfaces, created and maintained by
Meta (Facebook). UIs are split into small, reusable **components** that are composed into complex screens.

**Pros**

- **Component reusability** - reusable UI pieces simplify development and maintenance.
- **Efficient updates** - React computes the minimal set of DOM changes (reconciliation with a Virtual DOM),
  which avoids unnecessary DOM work.
- **Declarative syntax** - you describe what the UI should look like for a given state; React keeps the DOM in sync.
- **Large ecosystem and community** - routing, state management, testing tools, React Native for mobile.

**Cons**

- **Learning curve** - JSX, hooks, state management and context take practice.
- **Only the view layer** - routing, data fetching and build tooling come from other libraries, so
  projects need extra set-up and decisions.
- **Complex state management** in large apps often needs extra libraries such as Redux or Zustand.

## Q2. What do you understand by the Virtual DOM?

The Virtual DOM is a lightweight JavaScript representation of the UI (a tree of plain objects). When
state changes, React builds a new virtual tree, compares it with the previous one ("diffing") and then
applies only the necessary changes to the real DOM. This makes updates efficient and lets developers
write declarative code without manipulating the DOM by hand.

## Q3. Difference between the Virtual DOM and the real DOM

| | Real DOM | Virtual DOM |
| --- | --- | --- |
| What it is | The browser's tree of HTML elements (a browser API) | A JavaScript object tree kept in memory by React |
| Updating | Direct changes can trigger style recalculation, layout and paint | Cheap to create and compare; not drawn on screen |
| Who changes it | Your code or the library, via DOM APIs | React, on every render |
| Result | Shown to the user | Used to work out the minimal set of real DOM updates |

How React uses it: on a state change, React re-renders the affected components into a **new** virtual
tree, diffs it against the previous virtual tree, and commits only the differences to the real DOM.

## Q4. What is a component? What are the types of component?

A component is an independent, reusable piece of UI. It receives inputs (**props**), may hold its own
**state**, and returns what should appear on screen (JSX).

Types:

- **Function components** - plain JavaScript functions that return JSX. With hooks (React 16.8+) they
  can hold state and run side effects. This is the recommended style today.
- **Class components** - ES6 classes extending `React.Component` with a `render()` method; they use
  `this.state`, `setState()` and lifecycle methods.

Common patterns built on top of these:

- **Presentational vs container components** - one renders UI, the other fetches and manages data.
- **Higher-order components (HOCs)** - functions that take a component and return an enhanced one
  (e.g. adding authentication checks or data).

## Q5. Difference between class and function components

**1. Syntax**

Class component:

```jsx
import React, { Component } from "react";

class MyClassComponent extends Component {
  render() {
    return <div>Hello, I'm a class-based component!</div>;
  }
}

export default MyClassComponent;
```

Function component:

```jsx
function MyFunctionComponent() {
  return <div>Hello, I'm a function-based component!</div>;
}

export default MyFunctionComponent;
```

**2. State**

- Class: `this.state` and `this.setState()`, which triggers a re-render.
- Function: before React 16.8 function components were stateless; now they use the `useState` hook.

**3. Lifecycle and side effects**

- Class: lifecycle methods such as `componentDidMount`, `componentDidUpdate` and `componentWillUnmount`.
- Function: the `useEffect` hook covers the same cases.

**4. `this`**

- Class components rely on `this` (and method binding); function components do not.

## Q6. Explain the React component lifecycle

A class component goes through these phases:

**1. Mounting** (created and inserted into the DOM)

- `constructor(props)` - initialise state and bind methods.
- `static getDerivedStateFromProps(props, state)` - rarely used; derive state from props.
- `render()` - return the JSX.
- `componentDidMount()` - runs after the first render; good place for data fetching and subscriptions.

**2. Updating** (props or state change)

- `static getDerivedStateFromProps(props, state)`
- `shouldComponentUpdate(nextProps, nextState)` - return `false` to skip a re-render.
- `render()`
- `getSnapshotBeforeUpdate(prevProps, prevState)` - read DOM info (e.g. scroll position) before changes are applied.
- `componentDidUpdate(prevProps, prevState, snapshot)` - runs after the update.

**3. Unmounting** (removed from the DOM)

- `componentWillUnmount()` - cleanup: cancel requests, clear timers, remove listeners.

**4. Error handling** (an error in a child component)

- `static getDerivedStateFromError(error)` - update state to show a fallback UI.
- `componentDidCatch(error, info)` - log the error.

In function components, `useEffect(() => { ...; return cleanup; }, [deps])` covers mount, update and
unmount behaviour.

## Q7. Explain prop drilling in React and ways to avoid it

Prop drilling is passing props through several layers of components that do not use the data
themselves, only so that a deeply nested component can receive it.

```jsx
function App() {
  const data = "Hello from App";
  return <ParentComponent data={data} />;
}

function ParentComponent({ data }) {
  return <ChildComponent data={data} />; // only passes it along
}

function ChildComponent({ data }) {
  return <div>{data}</div>;
}
```

Ways to avoid it:

- **Context API** - `createContext` + a `Provider` high in the tree + `useContext` in any descendant.
- **State management libraries** - Redux, Zustand, etc. keep shared state in a global store.
- **Component composition** - pass components as `children` so intermediate components do not need the data.
- **Router hooks** - for routing data, React Router's `useParams` / `useLocation` read it directly.

## Q8-Q10. Coding tasks

Not submitted:

- **Q8** - counter app with Increment / Decrement buttons using `useState`.
- **Q9** - GitHub user finder in React using `https://api.github.com/users/<username>`.
- **Q10** - product listing from `https://fakestoreapi.com/products`, three products per row, with error handling.
