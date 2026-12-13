# Assignment 6 - Object-Oriented Programming in JavaScript

**Topics:** constructors, `this`, `call`/`apply`/`bind`, OOP principles (abstraction, polymorphism,
inheritance, encapsulation), classes, `super`.

**Status:** Q3 and Q10 were marked "uncompleted" in the original submission; short answers were added
during the repository cleanup and are marked *(added later)*. The encapsulation example (Q8) was
corrected - the original claimed that `remote._volume` could not be read, which is not true.

---

## Q1. What is a constructor and what is its purpose?

A constructor is a special function that is called automatically when an object is created with `new`,
either the `constructor()` method of a `class` or a regular constructor function.

Purpose:

- **Initialise properties** - give the new object a valid starting state.
- **Encapsulate creation** - all set-up logic for an object type lives in one place, acting as a
  blueprint for creating many similar objects.

## Q2. Explain the `this` keyword and its purpose

`this` refers to the object a function is operating on. For regular functions its value is decided **at
call time** by how the function is called:

- `obj.method()` - `this` is `obj`.
- `new Fn()` - `this` is the newly created object.
- `fn.call(obj)` / `fn.apply(obj)` / `fn.bind(obj)` - `this` is explicitly set to `obj`.
- A plain call `fn()` - `this` is `undefined` in strict mode (the global object otherwise).

**Arrow functions** do not have their own `this`; they use the `this` of the surrounding scope. That is
why an arrow function is a poor choice for an object method:

```js
const person = {
  name: "Alice",
  sayHello: () => {
    console.log(`Hello, my name is ${this.name}`);
  },
};
person.sayHello(); // "Hello, my name is undefined" - `this` is not `person`
```

**Dynamic context:**

```js
function greet() {
  console.log(`Hello, ${this.name}!`);
}

const person1 = { name: "Alice" };
const person2 = { name: "Bob" };

greet.call(person1); // "Hello, Alice!"
greet.call(person2); // "Hello, Bob!"
```

## Q3. What are `call`, `apply` and `bind`, and how do they differ? *(added later)*

All three set `this` for a function explicitly.

| Method | Calls the function immediately? | How arguments are passed | Returns |
| --- | --- | --- | --- |
| `call(thisArg, a, b)` | yes | one by one | the function's result |
| `apply(thisArg, [a, b])` | yes | as an array | the function's result |
| `bind(thisArg, a, b)` | no | one by one (pre-filled) | a new function with `this` fixed |

```js
function introduce(greeting, punctuation) {
  return `${greeting}, I am ${this.name}${punctuation}`;
}

const user = { name: "Alice" };

introduce.call(user, "Hi", "!");     // "Hi, I am Alice!"
introduce.apply(user, ["Hello", "."]); // "Hello, I am Alice."

const boundIntro = introduce.bind(user, "Hey");
boundIntro("?");                     // "Hey, I am Alice?"
```

## Q4. Explain OOP

Object-Oriented Programming is a paradigm that organises code into **objects** that bundle data
(properties) and behaviour (methods). Objects are usually created from classes (or, in JavaScript,
linked through prototypes). It models real-world entities and is built on four principles:
**abstraction, encapsulation, inheritance and polymorphism**.

## Q5. What is abstraction and what is its purpose?

Abstraction means exposing only the essential operations of an object and hiding the complex details
of how they work. Users of the object work with a simple interface.

```js
class BankAccount {
  constructor(accountNumber, accountHolder) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    this.balance = 0;
  }

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited ${amount} into account ${this.accountNumber}`);
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrew ${amount} from account ${this.accountNumber}`);
    }
  }
}

const account1 = new BankAccount("123456", "Sample User");
account1.deposit(1000);
account1.withdraw(200);
```

Callers only use `deposit()` and `withdraw()`; the validation rules are hidden inside the class.

## Q6. What is polymorphism and what is its purpose?

Polymorphism ("many forms") lets objects of different classes be used through a common interface. Each
class provides its own implementation of the same method, and calling code does not need to know the
exact type.

- **Base class** - defines `drive()`, which every vehicle must have.
- **Subclasses** - `Car` and `Motorcycle` each override `drive()` in their own way.
- **Using polymorphism** - code calls `vehicle.drive()` without knowing which kind of vehicle it has.

```js
class Vehicle {
  drive() {
    throw new Error("Subclasses must implement drive method.");
  }
}

class Car extends Vehicle {
  drive() {
    return "Driving a car vroom vroom!";
  }
}

class Motorcycle extends Vehicle {
  drive() {
    return "Riding a motorcycle vroom!";
  }
}

function takeVehicleForSpin(vehicle) {
  console.log(vehicle.drive());
}

takeVehicleForSpin(new Car());        // "Driving a car vroom vroom!"
takeVehicleForSpin(new Motorcycle()); // "Riding a motorcycle vroom!"
```

## Q7. What is inheritance and what is its purpose?

Inheritance lets one object or class (the child) reuse the properties and methods of another (the
parent). In JavaScript it is implemented through the **prototype chain**; the `class ... extends`
syntax is built on top of prototypes.

- **Code reuse** - shared behaviour is written once in the parent.
- **Organisation** - related types form a clear hierarchy.

Prototype-based version:

```js
function Shape(color) {
  this.color = color;
}
Shape.prototype.getColor = function () {
  return this.color;
};

function Circle(color, radius) {
  Shape.call(this, color); // call the parent constructor
  this.radius = radius;
}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.getArea = function () {
  return Math.PI * this.radius * this.radius;
};

const redCircle = new Circle("red", 5);
console.log("Color:", redCircle.getColor()); // "red"
console.log("Area:", redCircle.getArea());   // 78.53981633974483
```

## Q8. What is encapsulation and what is its purpose?

Encapsulation bundles data and the methods that operate on it into one unit (a class) and restricts
direct access to the internal state, exposing it only through well-defined methods. It protects data
integrity, hides implementation details and makes code easier to maintain.

A leading underscore such as `this._volume` is only a naming **convention** - the property can still be
read and changed from outside. Real privacy in JavaScript uses `#private` class fields (ES2022) or closures:

```js
class RemoteControl {
  #volume = 50; // truly private field

  increaseVolume() {
    if (this.#volume < 100) this.#volume += 10;
  }

  decreaseVolume() {
    if (this.#volume > 0) this.#volume -= 10;
  }

  getVolume() {
    return this.#volume;
  }
}

const remote = new RemoteControl();
console.log(remote.volume); // undefined - the private field is not accessible
// remote.#volume;          // SyntaxError outside the class

remote.increaseVolume();
console.log(remote.getVolume()); // 60
```

The volume can only change through `increaseVolume()` / `decreaseVolume()`, which keep it between 0 and 100.

## Q9. Explain classes in JavaScript

A class is a template for creating objects with the same properties and methods. JavaScript classes
(ES6) are syntax on top of constructor functions and prototypes.

```js
class ClassName {
  constructor(/* parameters */) {
    // initialisation code
  }

  method1() {
    // method code
  }
}
```

- **`constructor`** - called automatically by `new`; initialises the object's properties.
- **Methods** - functions shared by all instances (stored on the prototype).

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
  }
}

const person1 = new Person("Alice", 25);
const person2 = new Person("Bob", 30);

person1.greet(); // "Hello, my name is Alice and I'm 25 years old."
person2.greet(); // "Hello, my name is Bob and I'm 30 years old."
```

## Q10. What is the `super` keyword and what does it do? *(added later)*

`super` is used inside a subclass to access the parent class:

- **`super(...)`** in a subclass constructor calls the parent constructor. It must be called before
  `this` is used.
- **`super.method()`** calls the parent's version of a method, usually from an overriding method.

```js
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // sets this.name via Animal's constructor
    this.breed = breed;
  }
  speak() {
    return `${super.speak()} - woof!`;
  }
}

console.log(new Dog("Rex", "Labrador").speak()); // "Rex makes a sound - woof!"
```
