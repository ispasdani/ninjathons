## Hint

Keep the previous render's props. An effect's dependencies are compared one by one with `Object.is`.

## Hint

React runs **all** due cleanups before **any** of the new effects, which is why the output groups them.
