Simulate a few bank accounts. Write a constructor (or class) for an account and run the operations in `ops`, each a space-separated command:

| Command | Effect | Output |
|---|---|---|
| `open NAME` | creates an account with balance 0 | none |
| `deposit NAME AMOUNT` | adds the amount | none |
| `withdraw NAME AMOUNT` | takes it out, only if the balance covers it | `"ok"` or `"declined"` |
| `balance NAME` | | the balance, as a string |
| `count NAME` | | how many deposits and **successful** withdrawals the account has had |

Return the outputs in order. Every command after `open` names an account that's been opened.

## Constraints

- Up to 2000 operations; amounts are whole numbers from 1 to 10^6.
