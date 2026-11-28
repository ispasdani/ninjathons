Classes are the modern syntax for constructors and prototypes. They do the same job with less ceremony, and they're what you'll see in most current code.

## A class

```js
class Book {
  constructor(title, pages) {
    this.title = title;
    this.pages = pages;
  }

  isLong() {
    return this.pages > 400;
  }

  toString() {
    return `${this.title} (${this.pages} pages)`;
  }
}

const dune = new Book("Dune", 412);
dune.isLong(); // true
```

- `constructor` runs when you call `new Book(…)`, exactly like a constructor function.
- Methods written in the class body go on `Book.prototype`, shared by every book.
- Calling `Book()` without `new` throws, which avoids a whole category of bugs.
- Class bodies are always in strict mode.

Under the hood, `Book` is still a function and `dune`'s prototype is `Book.prototype`. Classes are a clearer way to write what you did in the constructors and prototypes lessons.

## Inheritance

```js
class Ebook extends Book {
  constructor(title, pages, sizeMb) {
    super(title, pages);  // run Book's constructor first
    this.sizeMb = sizeMb;
  }

  toString() {
    return `${super.toString()}, ${this.sizeMb} MB`;
  }
}
```

- `extends` sets up the prototype chain: `Ebook.prototype` inherits from `Book.prototype`.
- In a subclass constructor you must call `super(...)` **before** using `this`.
- A subclass can **override** a method, and still call the parent's version with `super.method()`.

## Polymorphism

Code that works with books doesn't need to know which kind it has:

```js
const shelf = [new Book("Emma", 474), new Ebook("Kindred", 264, 2)];
shelf.map(String); // each uses its own toString
```

Each object answers `toString()` its own way. That's **polymorphism**, and it's the main reason to use inheritance: one interface, many implementations.

## When not to inherit

Inheritance couples the child tightly to the parent: a change in `Book` can break every subclass. Use it for genuine "is a" relationships with shared behaviour, and keep hierarchies shallow (one or two levels). If you're inheriting just to reuse a helper method, a separate function or composition is usually better.
