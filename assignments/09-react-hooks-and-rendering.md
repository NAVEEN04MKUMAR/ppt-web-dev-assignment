# Assignment 9 - React Hooks, Data Flow and Rendering

**Topics:** hooks, `useState`, passing data between components, `key` prop, immutable state updates,
fragments, conditional rendering.

**Status:** Q1-Q3 are the original answers. Q4-Q7 had no answer in the original submission; short
answers were added during the repository cleanup and are marked *(added later)*. Coding tasks Q8-Q10
were not submitted.

---

## Q1. What are hooks in React? How do you identify hooks?

Hooks are functions that let function components use React features such as state (`useState`), side
effects (`useEffect`), context (`useContext`) and refs (`useRef`). They make stateful logic reusable
(through custom hooks) without class components.

Identification: by convention every hook's name starts with **`use`**. Hooks must follow the *rules of hooks*:

- Call them only at the top level of a function component or a custom hook.
- Do not call them inside loops, conditions or nested functions, so they run in the same order on every render.

## Q2. Explain the `useState` hook and what you can achieve with it

`useState` adds state to a function component. It returns the current value and a setter; calling the
setter schedules a re-render with the new value.

```jsx
const [count, setCount] = useState(0);
setCount(count + 1);
setCount((prev) => prev + 1); // functional update when the new value depends on the old one
```

Typical uses:

- **User input** - controlled form fields.
- **Toggles** - show/hide content, enable/disable features.
- **Any UI data that changes over time** - counters, lists, fetched data, loading and error flags.

## Q3. How do you pass data from one component to another?

**Props (parent to child)**

```jsx
// ParentComponent.jsx
import ChildComponent from "./ChildComponent";

function ParentComponent() {
  const data = "Hello from Parent";
  return <ChildComponent data={data} />;
}

export default ParentComponent;
```

```jsx
// ChildComponent.jsx
function ChildComponent(props) {
  return <div>{props.data}</div>;
}

export default ChildComponent;
```

**Callback functions (child to parent)** - the parent passes a function as a prop, and the child calls it with data.

```jsx
// ParentComponent.jsx
import { useState } from "react";
import ChildComponent from "./ChildComponent";

function ParentComponent() {
  const [receivedData, setReceivedData] = useState("");

  const handleChildData = (data) => {
    setReceivedData(data);
  };

  return (
    <div>
      <ChildComponent onDataReceived={handleChildData} />
      <p>Received data: {receivedData}</p>
    </div>
  );
}

export default ParentComponent;
```

```jsx
// ChildComponent.jsx
function ChildComponent({ onDataReceived }) {
  return (
    <button onClick={() => onDataReceived("Data from Child")}>
      Send Data to Parent
    </button>
  );
}

export default ChildComponent;
```

Other options for components far apart in the tree: lifting state up to a common parent, the Context
API, or a state management library.

## Q4. What is the significance of the `key` prop in React lists? *(added later)*

When rendering a list, each item needs a `key` that is **unique among its siblings and stable between
renders**. React uses keys to match items from the previous render with the new one, so it can
reorder, insert or remove only the changed items and keep each item's state attached to the right element.

Use a stable ID from the data (`key={todo.id}`). Avoid array indexes when the list can be reordered,
filtered or have items inserted, because state and input values can end up on the wrong item.

```jsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>{todo.text}</li>
  ))}
</ul>
```

## Q5. Why use `setState` instead of modifying state directly? *(added later)*

- Changing state directly (e.g. `this.state.count = 1` or `items.push(x)`) does **not** tell React that
  anything changed, so no re-render happens and the UI goes stale.
- `setState` / the `useState` setter schedules a re-render and lets React batch several updates together.
- React compares old and new state by reference. Creating a new object or array
  (`setItems([...items, x])`) makes the change detectable and keeps previous state intact.
- When the new value depends on the old one, use the functional form `setCount((c) => c + 1)` because
  updates are applied asynchronously.

## Q6. Explain React fragments and when to use them *(added later)*

A component must return a single root element. A **fragment** groups several children without adding
an extra DOM node: `<React.Fragment>...</React.Fragment>` or the short form `<>...</>`.

Use them when a wrapper `<div>` would break layout or HTML validity, e.g. returning several `<td>`
cells inside a `<tr>`, or list items inside a `<ul>`. The long form can take a `key` when rendering
fragments in a list.

```jsx
function Columns() {
  return (
    <>
      <td>Name</td>
      <td>Age</td>
    </>
  );
}
```

## Q7. How do you handle conditional rendering in React? *(added later)*

- **`if` / early return** before the JSX:

  ```jsx
  if (loading) return <p>Loading...</p>;
  ```

- **Ternary operator** inside JSX: `{isLoggedIn ? <Dashboard /> : <Login />}`
- **Logical `&&`** to render something or nothing: `{error && <p className="error">{error}</p>}`
  (be careful with numbers: `{count && ...}` renders `0` when `count` is 0).
- **Returning `null`** from a component renders nothing.
- **Lookup object** for many cases: `const views = { home: <Home />, about: <About /> }; return views[page];`

## Q8-Q10. Coding tasks

Not submitted:

- **Q8** - todo app in React: type a task and show it on submit.
- **Q9** - extend the todo app with "Update Status" and "Remove Todo".
- **Q10** - calculator app in React.
