# Assignment 10 - Node.js, Express and MongoDB

**Topics:** middleware, Express vs the plain `http` module, REST APIs, MongoDB, Mongoose.

**Status:** theory questions Q1-Q5 answered. Coding tasks Q6-Q10 (HTTP server, Express servers, todo
backend, MERN blog) were not submitted in this repository.

---

## Q1. Explain middleware in Node.js (Express)

Middleware functions run in sequence while an HTTP request is being processed, before the final route
handler sends the response. The term mostly refers to frameworks such as **Express**; the plain Node.js
`http` module has no built-in middleware system.

An Express middleware has the signature `(req, res, next)` and can:

- **Run in order** - they execute in the order they are registered with `app.use()` or on a route.
- **Read and modify** `req` and `res` - e.g. parse the body (`express.json()`), attach `req.user` after
  authentication, set headers.
- **End the cycle** - send a response itself (e.g. `401 Unauthorized`), or
- **Pass control** - call `next()` to hand over to the next middleware.
- **Handle errors** - error-handling middleware has four parameters `(err, req, res, next)` and runs when
  `next(err)` is called or a handler throws.

```js
const express = require("express");
const app = express();

app.use(express.json()); // built-in middleware: parse JSON bodies

app.use((req, res, next) => { // custom logging middleware
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use((err, req, res, next) => { // error-handling middleware
  res.status(500).json({ message: "Something went wrong" });
});
```

## Q2. Why use Express over plain Node.js?

Express is a framework built **on top of** Node.js's `http` module, so it is "Express with Node", not
"instead of Node".

- **Simplicity** - a higher-level API than raw `http.createServer`.
- **Routing** - `app.get('/users/:id', ...)` with route parameters and per-method handlers (GET, POST, PUT, DELETE).
- **Middleware** - easy to plug in body parsing, authentication, logging, CORS and error handling.
- **Helpers** - `res.json()`, `res.status()`, `res.send()`, static file serving.
- **Ecosystem** - a large community and many compatible middleware packages.

## Q3. What is a REST API?

A REST (Representational State Transfer) API is a web API that follows the REST architectural style:

- **Resources** - data is exposed as resources identified by URLs, e.g. `/users/42`.
- **HTTP methods** - GET (read), POST (create), PUT/PATCH (update) and DELETE (remove).
- **Stateless** - each request carries everything the server needs (e.g. an auth token); the server
  does not keep client session state between requests.
- **Representations** - resources are usually sent as JSON, with meaningful HTTP status codes (200, 201, 400, 404, 500).
- **Uniform interface** - consistent, predictable URL and method conventions.

## Q4. What is MongoDB used for?

MongoDB is an open-source, document-oriented **NoSQL** database. It stores data as JSON-like documents
(BSON) in collections, and suits applications whose data is hierarchical or changes shape over time.

- **Flexible schema** - documents in one collection can have different fields; fields can be added without migrations.
- **Natural fit for JavaScript** - documents map directly to JavaScript objects.
- **Horizontal scaling** - replica sets for availability, and sharding to spread data across servers
  (sharding is configured by the operator, not automatic for every deployment).
- **Rich queries and indexes** - filtering, aggregation pipelines, secondary and text indexes.

## Q5. What is Mongoose and how does it relate to MongoDB?

1. **MongoDB** is the database server that stores the data.
2. **Mongoose** is an **ODM** (Object Data Modeling) library for Node.js that sits on top of the official
   MongoDB driver. It adds:
   - **Schemas** - define the shape, types, defaults and validation rules of documents.
   - **Models** - classes created from schemas with methods like `find`, `create`, `findByIdAndUpdate`.
   - **Middleware (hooks)**, population of references, and query helpers.

```js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});

const User = mongoose.model("User", userSchema);
// await User.create({ name: "Sample User", email: "user@example.com" });
```

## Q6-Q10. Coding tasks

Not submitted:

- **Q6** - HTTP-module server with `/` (welcome message), `/men` and `/women` (10 products each) and a 404 for other paths.
- **Q7** - Express server with `/random` returning `{ random: <number> }`.
- **Q8** - Express counter API: `/`, `/increment`, `/decrement`, each returning `{ counter }`.
- **Q9** - Express todo API: `/`, `/add` (with a validation middleware requiring `task`), `/update/:id`, `/delete/:id`.
- **Q10** - full-stack MERN blog ("PW Blog") with registration, login, and CRUD for posts where users can only delete their own posts.
