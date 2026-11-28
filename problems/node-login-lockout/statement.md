Implement the decision a Passport "local strategy" makes for each login attempt, with protection against password guessing.

`users` are `NAME:PASSWORD` (names compared **case-insensitively**). Each attempt is `TIME NAME PASSWORD`:

- If the account name is locked (its lock ends **after** `TIME`): `locked` (and the password isn't even checked).
- If the name exists and the password matches: `welcome NAME` (lowercased), and its failure history is cleared.
- Otherwise it's a failure for that name (whether or not the user exists). Count the failures for that name within the last `windowSec` seconds (times greater than `TIME - windowSec`), including this one. If that reaches `maxFailures`, lock the name until `TIME + lockSec`, clear its failures, and answer `invalid username or password, account locked`. Otherwise `invalid username or password`.

The same message for an unknown user and a wrong password is deliberate: it doesn't reveal which usernames exist.
