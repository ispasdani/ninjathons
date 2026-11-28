An app deployed to several environments reads its settings from environment variables. Check them **at start-up**, so a missing database URL fails loudly before the first request instead of crashing later.

`env` holds `NAME=VALUE` lines (split at the first `=`). Each schema rule is `NAME TYPE [required] [default=VALUE]`. For each rule, in order:

- A missing or empty variable takes the default if there is one; otherwise it's an error `NAME is required` if required, or simply left out.
- Then the value must match its type (an error stops that variable):
  - `string`: anything;
  - `int`: optional `-` and digits (`NAME must be an integer`);
  - `port`: digits, 1 to 65535 (`NAME must be a port (1-65535)`);
  - `bool`: `true`/`1`/`yes` or `false`/`0`/`no`, any case (`NAME must be true or false`);
  - `url`: parses with `new URL` and has a host (`NAME must be a URL`);
  - `enum:A,B,C`: one of those (`NAME must be one of A, B, C`).

If there are errors, return them all in order. Otherwise return `ok` followed by a space and the config as JSON, with numbers and booleans converted.
