Databases get stolen. When yours is, the passwords in it must be useless to the thief. That rules out storing them as plain text, or even encrypted (the key would usually be stolen with them). Passwords are **hashed**.

## Hashing, salting, stretching

A **hash** is a one-way function: easy to compute from the password, practically impossible to reverse. On login, hash what was typed and compare it with the stored hash.

But plain fast hashes (MD5, SHA-256) are wrong for passwords:

- **Identical passwords give identical hashes**, so one crack reveals every account using that password, and attackers use precomputed tables. Fix: a random **salt** per password, mixed in before hashing and stored with the hash.
- **Fast hashes are fast to guess**: a graphics card tries billions of SHA-256 guesses per second. Fix: a deliberately **slow** function with a tunable **cost** (work factor), so each guess takes, say, 100 ms.

Password hashing functions do all of this: **bcrypt**, **scrypt**, and **Argon2id** (the current recommendation).

```js
import bcrypt from "bcryptjs";

const hash = await bcrypt.hash(password, 12);   // cost 12: 2^12 rounds
// "$2b$12$Ns5ZzQ…" ← algorithm, cost, salt and hash in one string

const ok = await bcrypt.compare(attempt, hash);
```

The stored string is **self-describing**: it records the algorithm, the cost and the salt, so `compare` knows exactly how to recompute. The exercise uses a toy hash with the same structure to practise the verification logic.

## Comparing in constant time

Comparing two strings character by character and stopping at the first difference takes slightly longer the more characters match, which an attacker can measure over many requests. Compare hashes in **constant time** (`crypto.timingSafeEqual`, which `bcrypt.compare` does for you).

## Upgrading hashes

Computers get faster, so the cost should rise over time. But you can't rehash stored passwords: you don't know them. You can **when users log in**: after a successful check, if the stored cost is below today's, hash the password again with the new cost and save it. Over months, active accounts migrate automatically.

## Password rules that help

- **Minimum length** (12+ characters), no maximum below 64, and allow every character including spaces: passphrases are strong and memorable.
- **Check against breached passwords** (Have I Been Pwned's API checks a hash prefix, never the password itself).
- Skip composition rules ("one capital, one symbol") and forced periodic changes; they lead to weaker passwords.
- Let password managers work: allow paste, use `autocomplete="new-password"`.

## Never

Never store, log or email a plain password. "Forgot password" flows send a single-use, expiring reset **link**, never the old password, which you shouldn't be able to see.
