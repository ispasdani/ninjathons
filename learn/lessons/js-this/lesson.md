`this` causes more confusion than almost anything else in JavaScript, because it isn't decided where a function is **written** but where it's **called**. Learn the handful of rules and the confusion goes away.

## Rule 1: method calls

When a function is called as `something.method()`, `this` is `something`, the object before the last dot.

```js
const counter = {
  count: 0,
  increment() { this.count++; },
};
counter.increment(); // this === counter
```

## Rule 2: plain calls

Called as a plain function, `this` is `undefined` in strict mode, which is what modules and classes always use. (In old non-strict scripts it's the global object, which caused many silent bugs.)

```js
const inc = counter.increment;
inc(); // TypeError: Cannot read properties of undefined
```

This is the classic bug: passing a method somewhere detaches it from its object. `setTimeout(counter.increment, 100)` and `button.addEventListener("click", counter.increment)` both lose `this`.

## Rule 3: call, apply and bind

You can set `this` explicitly:

```js
function greet(greeting) { return `${greeting}, ${this.name}`; }
const ana = { name: "Ana" };

greet.call(ana, "Hi");      // this = ana, arguments listed
greet.apply(ana, ["Hi"]);   // this = ana, arguments as an array
const hiAna = greet.bind(ana); // a new function with this fixed to ana
hiAna("Hello");
```

A bound function's `this` is permanent: calling it with `call` or binding it again doesn't change it.

## Rule 4: new

With `new`, `this` is the freshly created object (previous lesson).

## Arrow functions don't have their own `this`

An arrow function uses the `this` of the place it was **written**, like any other variable from the surrounding scope. That makes arrows perfect for callbacks inside methods:

```js
const timer = {
  seconds: 0,
  start() {
    setInterval(() => { this.seconds++; }, 1000); // this is timer
  },
};
```

and wrong as methods themselves:

```js
const bad = { name: "x", hi: () => this.name }; // this is NOT bad
```

## Event handlers

In a DOM event listener written as a regular function, `this` is the element the listener is attached to. Most code uses `event.currentTarget` instead, which works the same with arrow functions.

## A checklist

To work out `this`, look at the **call site**:

1. Called with `new`? The new object.
2. Called through a bound function? The bound value.
3. Called with `call` or `apply`? Their first argument.
4. Called as `obj.fn()`? `obj`.
5. Otherwise: `undefined` (strict mode).

And arrow functions skip the list entirely: they use the surrounding `this`.
