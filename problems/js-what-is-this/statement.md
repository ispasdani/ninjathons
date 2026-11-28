Each string in `calls` is a JavaScript call expression in **strict mode** (as in any module or class). The function being called is a normal `function`, never an arrow function. For each, return what `this` is inside the call:

| Call | `this` | Return |
|---|---|---|
| `f()` | nothing | `"undefined"` |
| `obj.f()`, `a.b.f()` | the object before the last dot | `"obj"`, `"a.b"` |
| `f.call(x)`, `f.apply(x, args)`, `a.f.call(x)` | the first argument | `"x"` |
| `f.bind(x)()`, `f.bind(x).call(y)`, `f.bind(x).bind(y)()` | the **first** bound value; later `call`s and `bind`s can't change it | `"x"` |
| `new F()` | the newly created object | `"new object"` |
| `(0, obj.f)()` | the method was detached from its object | `"undefined"` |

Arguments to `call`, `apply` and `bind` are simple names.

## Constraints

- Up to 1000 calls, each matching one of the shapes above.
