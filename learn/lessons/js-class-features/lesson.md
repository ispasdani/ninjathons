Classes have a few more features that turn up all the time in real code.

## Class fields

Declare properties at the top of the class instead of in the constructor:

```js
class Cart {
  items = [];           // every cart starts with its own empty array
  currency = "EUR";
}
```

## Private fields and methods

A name starting with `#` is **private**: only code inside the class body can use it. Not subclasses, not the console, nothing.

```js
class Account {
  #balance = 0;

  deposit(amount) {
    if (amount <= 0) throw new RangeError("Amount must be positive");
    this.#balance += amount;
  }

  #log(message) { /* private helper */ }
}

const acc = new Account();
acc.#balance; // SyntaxError, even from the console
```

This is real privacy enforced by the language. Older code often used an underscore (`this._balance`) as a polite "please don't touch", which nothing actually enforced.

## Getters and setters

A getter is a method that's read like a property; a setter runs when the property is assigned:

```js
class Rectangle {
  #width;
  #height;
  constructor(w, h) { this.#width = w; this.#height = h; }

  get area() {
    return this.#width * this.#height;
  }

  get width() { return this.#width; }
  set width(value) {
    if (value <= 0) throw new RangeError("Width must be positive");
    this.#width = value;
  }
}

const r = new Rectangle(2, 3);
r.area;      // 6: no brackets
r.width = 5; // runs the setter, with validation
r.width = -1; // throws
```

Use getters for values **computed** from other state (area, full name, total price), so they can never get out of date. Use setters to **validate** changes. Keep both cheap and free of surprises: someone reading `r.area` doesn't expect it to send a network request.

## Static members

`static` methods and fields belong to the **class itself**, not to instances:

```js
class Temperature {
  static ABSOLUTE_ZERO = -273.15;
  static fromFahrenheit(f) { return new Temperature((f - 32) * 5 / 9); }
}

Temperature.fromFahrenheit(212);
```

Typical uses: alternative constructors (`fromFahrenheit`, `fromJSON`), constants, and helpers that relate to the class but don't need a particular instance.

## Putting it together

A well-built class keeps its data private, exposes a small set of methods, uses getters for derived values and setters (or methods) that keep the data valid. Everything outside the class then has to go through those doors, which is exactly what makes bugs easier to find.
