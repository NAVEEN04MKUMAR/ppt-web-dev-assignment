# Assignment 4 - JavaScript and ES6 Fundamentals

**Topics:** hoisting, temporal dead zone, `var` / `let` / `const`, ES6 features, template literals,
`map` vs `forEach`, destructuring, default parameters, spread operator.

**Status:** all 10 questions answered.

---

## Q1. Explain hoisting in JavaScript

Hoisting is JavaScript's behaviour of processing declarations **before** any code runs. During the
creation phase of a scope, the engine registers every declaration, so they behave as if they were
moved to the top of their scope (the code is not actually moved).

- `var` declarations are hoisted and initialised to `undefined`.
- Function declarations are hoisted together with their body, so they can be called before they appear.
- `let`, `const` and `class` declarations are hoisted too, but stay **uninitialised** until their line runs
  (see the temporal dead zone below).

```js
console.log(x); // undefined (declaration hoisted, assignment not)
var x = 5;

foo(); // "Hello, world!"
function foo() {
  console.log("Hello, world!");
}
```

## Q2. Explain the temporal dead zone (TDZ)

The TDZ is the period from the start of a block until the line where a `let`, `const` or `class`
variable is declared. The variable exists (it is hoisted) but is not initialised, so any access during
this period throws a `ReferenceError`.

```js
console.log(x); // ReferenceError: Cannot access 'x' before initialization
let x = 10;
```

## Q3. Difference between `var` and `let`

**Re-declaration**

- `var`: can be re-declared in the same scope without an error.
- `let`: cannot be re-declared in the same scope; doing so is a `SyntaxError`.

**Scope**

- `var`: function-scoped. A `var` declared inside a block (loop, `if`) is visible in the whole function.
  At the top level of a script it becomes a property of the global object (`window` in browsers).
- `let`: block-scoped - visible only inside the nearest `{ ... }`.

**Hoisting**

- `var` is initialised to `undefined` when hoisted; `let` is in the TDZ until its declaration.

## Q4. What are the major features introduced in ECMAScript 6 (ES2015)?

- `let` and `const` (block scoping).
- **Arrow functions** - concise syntax with lexical `this`.
- **Classes** - `class`, `extends`, `super`, `constructor`.
- **Template literals** - backtick strings with `${}` interpolation and multi-line support.
- **Destructuring**, **default parameters**, **rest/spread** (`...`) for arrays and function arguments.
- **Promises** - built-in handling of asynchronous operations.
- **Modules** - `import` / `export`.
- **`Map`, `Set`, `WeakMap`, `WeakSet`** collections.
- **Iterators, generators** (`function*`) and the `for...of` loop.
- **Symbols** and **typed arrays** for binary data.

(Object spread `{ ...obj }` came later, in ES2018.)

## Q5. What is the difference between `let` and `const`?

- Both are block-scoped and both are in the TDZ before their declaration.
- `let` variables can be reassigned.
- `const` variables must be initialised when declared and cannot be reassigned.
- `const` does **not** make a value immutable: the properties of a `const` object or array can still change.

```js
const user = { name: "Alice" };
user.name = "Bob"; // allowed - mutating the object
// user = {};      // TypeError: Assignment to constant variable.
```

## Q6. What are template literals in ES6 and how do you use them?

Template literals are strings wrapped in backticks (`` ` ``). They support embedded expressions with
`${expression}` and can span multiple lines without `\n`.

```js
const name = "Alice";
const age = 30;
const message = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(message);
```

## Q7. What is the difference between `map` and `forEach`?

- `forEach()` runs a callback for each element and returns `undefined`. Use it for side effects (logging, updating something outside).
- `map()` runs a callback for each element and returns a **new array** of the callback's return values. Use it to transform data.
- Neither mutates the original array by itself.

```js
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((num) => {
  console.log(num);
});

const squaredNumbers = numbers.map((num) => num * num);
console.log(squaredNumbers); // [1, 4, 9, 16, 25]
```

## Q8. How can you destructure objects and arrays in ES6?

Destructuring extracts values from objects or arrays into separate variables.

**Objects** - match by property name:

```js
const person = {
  firstName: "Alice",
  lastName: "Smith",
  age: 22,
};

const { firstName, lastName, age } = person;

console.log(firstName); // "Alice"
console.log(lastName);  // "Smith"
console.log(age);       // 22
```

**Arrays** - match by position:

```js
const numbers = [1, 2, 3, 4, 5];

const [first, second, third] = numbers;

console.log(first);  // 1
console.log(second); // 2
console.log(third);  // 3
```

## Q9. How can you define default parameter values in ES6 functions?

Write `param = defaultValue` in the parameter list. The default is used when the argument is missing or `undefined`.

```js
function greet(name = "Guest") {
  console.log(`Hello, ${name}!`);
}

greet();        // "Hello, Guest!"
greet("Alice"); // "Hello, Alice!"
```

## Q10. What is the purpose of the spread operator (`...`)?

It expands an iterable (array, string) or an object into individual elements or properties.

1. **Copying arrays** (shallow copy):

   ```js
   const originalArray = [1, 2, 3];
   const copiedArray = [...originalArray];
   ```

2. **Merging objects** (object spread, ES2018). Later properties override earlier ones:

   ```js
   const person = { firstName: "Alice", lastName: "Smith" };
   const details = { age: 30, ...person };
   console.log(details); // { age: 30, firstName: "Alice", lastName: "Smith" }
   ```

3. **String to characters**:

   ```js
   const characters = [..."hello"];
   console.log(characters); // ["h", "e", "l", "l", "o"]
   ```

4. **Passing array elements as function arguments**: `Math.max(...[3, 7, 2])` returns `7`.
