"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "lo": -3,
        "hi": 8,
        "n": 25
    },
    {
        "lo": -14,
        "hi": -3,
        "n": 16
    },
    {
        "lo": -19,
        "hi": 3,
        "n": -30
    },
    {
        "lo": 3,
        "hi": 0,
        "n": 23
    },
    {
        "lo": -14,
        "hi": 3,
        "n": 10
    },
    {
        "lo": 15,
        "hi": 9,
        "n": -18
    },
    {
        "lo": -18,
        "hi": 10,
        "n": 11
    },
    {
        "lo": 0,
        "hi": 7,
        "n": -23
    },
    {
        "lo": 13,
        "hi": -5,
        "n": -13
    },
    {
        "lo": -5,
        "hi": -4,
        "n": 3
    },
    {
        "lo": 10,
        "hi": -5,
        "n": 15
    },
    {
        "lo": -8,
        "hi": 16,
        "n": -14
    }
]
print(json.dumps(tests))
