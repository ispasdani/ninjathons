"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "attempts": 8,
        "baseMs": 84
    },
    {
        "attempts": 5,
        "baseMs": 21
    },
    {
        "attempts": 3,
        "baseMs": 148
    },
    {
        "attempts": 8,
        "baseMs": 264
    },
    {
        "attempts": 1,
        "baseMs": 215
    },
    {
        "attempts": 2,
        "baseMs": 166
    },
    {
        "attempts": 0,
        "baseMs": 241
    },
    {
        "attempts": 8,
        "baseMs": 388
    },
    {
        "attempts": 2,
        "baseMs": 192
    },
    {
        "attempts": 8,
        "baseMs": 52
    },
    {
        "attempts": 5,
        "baseMs": 458
    },
    {
        "attempts": 0,
        "baseMs": 416
    }
]
print(json.dumps(tests))
