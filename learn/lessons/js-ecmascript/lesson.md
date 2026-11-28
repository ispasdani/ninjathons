JavaScript is standardised as **ECMAScript** by a committee called TC39, made up of browser makers, companies and invited experts. A new edition comes out every year (ES2015, ES2016, … ES2025), and the language you write today is very different from the JavaScript of 2010.

## How features get in

Every proposal moves through **stages**:

- **Stage 0–1**: an idea and a problem statement.
- **Stage 2**: a draft of the syntax and behaviour.
- **Stage 2.7–3**: the design is finished; browsers start implementing it.
- **Stage 4**: two shipping implementations and tests: it goes into the next edition.

You can follow proposals on GitHub (`tc39/proposals`). Features at stage 3 often ship in browsers before they're officially in a yearly edition.

## ES2015 (ES6), the big one

Nearly everything that makes JavaScript feel modern arrived in 2015: `let` and `const`, arrow functions, classes, modules, template literals, destructuring, default parameters, rest and spread, `Promise`, `Map` and `Set`, `for…of`. If you've followed this course, you're already writing ES2015+.

## Since then, the ones you'll use most

```js
// Optional chaining and nullish coalescing (ES2020)
const city = user?.address?.city ?? "unknown";

// ?? only falls back on null/undefined; || also falls back on 0, "" and false
const pageSize = settings.pageSize ?? 20;   // 0 stays 0
settings.retries ??= 3;                      // logical assignment (ES2021)

// Array helpers
list.at(-1);                     // last item (ES2022)
list.includes(x);                // ES2016
list.flat(), list.flatMap(f);    // ES2019
list.toSorted(), list.toReversed(), list.with(0, "x"); // copies, not in-place (ES2023)
Object.groupBy(people, (p) => p.team);                  // ES2024

// Objects
Object.entries(obj), Object.fromEntries(pairs);  // ES2017, ES2019
structuredClone(value);                          // deep copy

// Numbers and strings
1_000_000;                       // numeric separators
"abc".padStart(5, "*");
"a-b-c".replaceAll("-", "/");

// Async
await fetch(url);                // top-level await in modules (ES2022)
```

## Using new features safely

Most features are supported in every current browser within a year or two. For anything very new, check Baseline (from the browser compatibility lesson). Build tools like **Babel** (or the transpilers built into Vite and esbuild) can rewrite newer syntax into older syntax when you must support old browsers; for most sites today that's no longer necessary.

## Write modern, readable code

The point of new syntax isn't to be clever: it's to say what you mean with less noise. `user?.address?.city ?? "unknown"` replaces four lines of `if`s and states the intent exactly. The exercise uses spread, `Object.entries` and recursion to merge settings objects, a task that used to need a utility library.
