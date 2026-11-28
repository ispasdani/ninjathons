## Hint

Apply the steps in order: sanitisers change the value later validators see, so `trim` before `notEmpty` rejects a value of only spaces.

## Hint

Never trust `req.body`. Validating on the server is the real check; the browser's validation is only a convenience.
