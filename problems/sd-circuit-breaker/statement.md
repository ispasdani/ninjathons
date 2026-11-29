Simulate a **circuit breaker** on downstream calls.

- `ops[i] == 0` — success call.
- `ops[i] == 1` — failure call.

Start **closed**. In closed: successes reset the failure streak (`ok`); failures append `fail` and count toward opening when the streak reaches `failureThreshold` (then open, reset streak).

While **open**, the next call is a **half-open trial** (not rejected): success → closed (`ok`); failure → stay open (`fail`). Repeat.

Return the status string after **every** call: `ok` or `fail`.

## Constraints

- `1 <= failureThreshold <= 10^4`
- `1 <= ops.length <= 10^4`
