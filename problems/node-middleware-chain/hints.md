## Hint

Walk the stack once per request, keeping one flag: is there an error? It decides whether ordinary middleware or error handlers run.

## Hint

Error handlers go **last**, after the routes, so they can catch errors from everything above them.
