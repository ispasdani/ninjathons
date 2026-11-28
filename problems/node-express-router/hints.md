## Hint

Compile each route path to a regular expression once, remembering the parameter names in order.

## Hint

Because order matters, `/users/new` must be registered before `/users/:id`, or `new` is captured as an id. That's a classic Express bug.
