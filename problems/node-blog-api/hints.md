## Hint

Check in a fixed order: authentication, then whether the resource is visible, then permission, then validation. Each step can only make the response stricter.

## Hint

Returning 404 instead of 403 for someone else's draft avoids even revealing that it exists.
