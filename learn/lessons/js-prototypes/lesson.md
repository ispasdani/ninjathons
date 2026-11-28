Every JavaScript object has a hidden link to another object, its **prototype**. When you read a property the object doesn't have, JavaScript looks on the prototype, then on the prototype's prototype, and so on: the **prototype chain**. This is how JavaScript does inheritance, and it's what classes use behind the scenes.

## The chain in action

```js
const animal = { legs: 4, describe() { return `${this.name} has ${this.legs} legs`; } };
const bird = Object.create(animal);   // bird's prototype is animal
bird.legs = 2;
const robin = Object.create(bird);
robin.name = "Robin";

robin.describe(); // "Robin has 2 legs"
```

To find `robin.describe`, JavaScript checks `robin` (no), `bird` (no), `animal` (yes). For `this.legs` it checks `robin` (no) and `bird` (yes, 2), so it never reaches `animal`'s 4. A property on an object **shadows** the same name further up.

Reading goes up the chain; **writing doesn't**: `robin.legs = 3` creates a new own property on `robin` and leaves `bird` alone.

The chain ends at `Object.prototype` (which provides `toString`, `hasOwnProperty` and friends), whose prototype is `null`.

## Own properties vs inherited ones

```js
Object.hasOwn(robin, "name");  // true
Object.hasOwn(robin, "legs");  // false: it's inherited
"legs" in robin;               // true: in checks the whole chain
Object.keys(robin);            // ["name"]: own, enumerable properties only
```

## Constructors and `.prototype`

A function's `prototype` property is the object that becomes the prototype of everything it constructs with `new`:

```js
function Dog(name) { this.name = name; }
Dog.prototype.bark = function () { return "Woof"; };
const rex = new Dog("Rex");
Object.getPrototypeOf(rex) === Dog.prototype; // true
```

Note the naming trap: `Dog.prototype` is *not* Dog's prototype; it's the prototype Dog gives to the objects it creates. To read any object's actual prototype, use `Object.getPrototypeOf(obj)`. (You'll also see `obj.__proto__` in old code; avoid it.)

## Inheriting between constructors

```js
function Animal(name) { this.name = name; }
Animal.prototype.eat = function () { return `${this.name} eats`; };

function Dog(name) { Animal.call(this, name); }
Object.setPrototypeOf(Dog.prototype, Animal.prototype);

new Dog("Rex").eat(); // found on Animal.prototype
```

`Animal.call(this, name)` runs the parent's setup on the new object; `setPrototypeOf` links the prototypes so dogs find animal methods. It works but it's fiddly, which is exactly what `class … extends` tidies up. Understanding this version means classes will never feel like magic.
