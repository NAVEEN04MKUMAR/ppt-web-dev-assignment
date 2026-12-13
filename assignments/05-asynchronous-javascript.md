# Assignment 5 - Asynchronous JavaScript

**Topics:** synchronous vs asynchronous code, Web APIs, timers, callbacks, promises, `async`/`await`,
`try`/`catch`, `fetch`.

**Status:** Q1, Q2 and Q5 had no answer in the original submission; short answers were added during
the repository cleanup and are marked *(added later)*. The rest are the original answers, lightly edited.

---

## Q1. What is the difference between synchronous and asynchronous code? *(added later)*

- **Synchronous** code runs line by line; each statement must finish before the next starts. A slow
  operation blocks everything after it (and, in the browser, blocks the UI).
- **Asynchronous** code starts a long-running task (timer, network request, file read) and continues
  with the next statement. The result is handled later through a callback, promise or `await`, via the
  event loop.

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// Output: 1, 3, 2
```

## Q2. What are Web APIs? *(added later)*

Web APIs are features provided by the **browser** (not by the JavaScript language itself) that scripts
can call, for example the DOM, `setTimeout`/`setInterval`, `fetch`, `localStorage`, Geolocation and
`console`. Many of them run work outside the JavaScript call stack; when the work finishes, its callback
is placed in a task queue and executed by the event loop once the call stack is empty.
(Node.js provides its own set of APIs, such as `fs` and `http`, in the same way.)

## Q3. Explain `setTimeout` and `setInterval`

**`setInterval(fn, delay)`** runs `fn` repeatedly, every `delay` milliseconds, until `clearInterval(id)` is called.

```js
let counter = 0;

function updateCounter() {
  counter++;
  console.log("Counter: " + counter);
}

const id = setInterval(updateCounter, 1000); // every 1 second
// clearInterval(id); // stops it
```

**`setTimeout(fn, delay)`** runs `fn` once, after at least `delay` milliseconds. It can be cancelled with `clearTimeout(id)`.

```js
function showMessage() {
  console.log("Delayed message after 2000 milliseconds");
}

setTimeout(showMessage, 2000);
```

## Q4. How can you handle async code in JavaScript?

**Callbacks** - a function passed to another function and called when the operation completes.
Deep nesting leads to "callback hell".

```js
fetchData(function (data) {
  processData(data, function (result) {
    displayResult(result);
  });
});
```

**Promises** - chain `.then()` / `.catch()` instead of nesting callbacks (see Q6).

**Async/await** - write promise-based code that reads like synchronous code.

```js
async function fetchAndProcess() {
  try {
    const data = await fetchData();
    const result = await processData(data);
    displayResult(result);
  } catch (error) {
    handleError(error);
  }
}
```

## Q5. What are callbacks and callback hell? *(added later)*

A **callback** is a function passed as an argument to another function, to be called later - for
example when a timer fires or data arrives.

**Callback hell** (the "pyramid of doom") happens when several dependent asynchronous steps are written
as callbacks nested inside callbacks. The code drifts to the right, becomes hard to read, and error
handling must be repeated at every level. Promises and `async`/`await` solve this by flattening the flow.

```js
getUser(id, (user) => {
  getOrders(user, (orders) => {
    getDetails(orders[0], (details) => {
      console.log(details); // three levels deep
    });
  });
});
```

## Q6. What are promises? Explain three promise methods

A **promise** is an object representing the eventual result of an asynchronous operation. It is in one
of three states: *pending*, *fulfilled* (resolved with a value) or *rejected* (with a reason).

**`then()`** - registers callbacks for fulfilment (and optionally rejection). It returns a new promise, so calls can be chained.

```js
myPromise.then(
  (result) => console.log("Resolved:", result),
  (error) => console.error("Rejected:", error)
);
```

**`catch()`** - handles a rejection anywhere earlier in the chain; shorthand for `.then(undefined, onRejected)`.

```js
myPromise
  .then((result) => console.log("Resolved:", result))
  .catch((error) => console.error("Caught:", error));
```

**`finally()`** - runs a callback whether the promise was fulfilled or rejected; useful for cleanup.

```js
myPromise
  .then((result) => console.log("Resolved:", result))
  .catch((error) => console.error("Caught:", error))
  .finally(() => console.log("Cleanup or final tasks"));
```

Static helpers such as `Promise.all`, `Promise.allSettled`, `Promise.race` and `Promise.any` combine several promises.

## Q7. What are the `async` and `await` keywords?

They make promise-based code read like synchronous code.

- **`async`** before a function makes it always return a promise. A returned value becomes the
  fulfilled value; a thrown error becomes the rejection.
- **`await`** (inside an `async` function, or at the top level of an ES module) pauses that function until
  the promise settles, then returns its value or throws its error. Other code keeps running meanwhile.

```js
async function processAsyncData() {
  try {
    const data = await fetchData();
    const processedResult = await processData(data);
    return processedResult;
  } catch (error) {
    console.error("An error occurred:", error);
  }
}
```

## Q8. Explain the purpose of the `try` and `catch` block. Why do we need it?

`try...catch` handles errors at runtime. Code that might throw goes inside `try`; if an error is thrown,
execution jumps to `catch`, which receives the error object. An optional `finally` block always runs.

- **Error recovery** - provide a fallback (default value, retry, user message) instead of crashing.
- **Graceful handling** - log the error and keep the rest of the program running.
- With `async`/`await`, `try...catch` is how rejected promises are handled.

## Q9. Explain `fetch`

`fetch` is a Web API for making HTTP requests. It returns a promise that resolves to a `Response` object.
The promise only rejects on network failure - an HTTP error status such as 404 still resolves, so check `response.ok`.

```js
fetch("https://api.example.com/items")
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

- `url` - the resource to request.
- `options` (optional) - `method`, `headers`, `body`, etc.

## Q10. How do you define an asynchronous function using async/await?

Put `async` before the function. It returns a promise that resolves to the returned value, or rejects if an error is thrown.

```js
async function getUser(id) {
  const response = await fetch(`https://api.example.com/users/${id}`);
  return response.json();
}

// Arrow function form
const getUserArrow = async (id) => {
  const response = await fetch(`https://api.example.com/users/${id}`);
  return response.json();
};
```
