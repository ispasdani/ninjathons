Objects are JavaScript's main way of grouping data: a user, a cart, the settings of an app. You've used them already; this course leans on them heavily, so it's worth knowing them properly.

## Creating and reading

```js
const user = {
  name: "Ana",
  age: 31,
  "favourite colour": "teal",
  address: { city: "Porto" },
};

user.name;                 // "Ana"
user["favourite colour"];  // bracket access for keys that aren't valid names
const key = "age";
user[key];                 // 31: bracket access with a variable
user.address.city;         // "Porto"
user.phone;                // undefined: missing properties aren't errors
user.phone?.number;        // undefined: optional chaining stops at a missing link
```

Use dots when you know the property name while writing the code, and brackets when it's in a variable or isn't a valid identifier.

## Changing them

```js
user.age = 32;          // update
user.email = "a@b.pt";  // add
delete user.email;      // remove
"name" in user;         // true
```

`const` stops you reassigning the variable, not changing the object it points to.

## Looping

```js
for (const key of Object.keys(user)) { … }
for (const [key, value] of Object.entries(user)) { … }
Object.values(prices).reduce((a, b) => a + b, 0);
```

Keys come back in a predictable order: integer-like keys ascending, then the rest in the order they were added.

## Objects as lookup tables

Counting and grouping are the bread and butter of objects:

```js
const counts = {};
for (const word of words) {
  counts[word] = (counts[word] ?? 0) + 1;
}
```

`??` (nullish coalescing) gives the right-hand side only when the left is `null` or `undefined`. For keys that aren't strings, or when you add and delete keys a lot, a `Map` is the better tool.

## References, not copies

Objects are passed around **by reference**: assigning one to another variable doesn't copy it.

```js
const a = { n: 1 };
const b = a;
b.n = 2;
a.n; // 2: same object

const copy = { ...a };          // shallow copy
const deep = structuredClone(a); // deep copy, nested objects included
```

Spread also merges: `{ ...defaults, ...options }`; later properties win.

## Destructuring

Pull properties out into variables in one go:

```js
const { name, address: { city }, phone = "none" } = user;
function greet({ name, age }) { return `${name} is ${age}`; }
```

Default values (`phone = "none"`) apply when the property is `undefined`. Destructuring function parameters is a neat way to accept "options objects" with named arguments.

## JSON

Objects map naturally to JSON, the text format APIs use. `JSON.parse(text)` turns JSON into objects and arrays; `JSON.stringify(value)` turns them back into text. You'll meet JSON properly later in the course; the exercise uses it to hand you data.
