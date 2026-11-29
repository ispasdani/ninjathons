"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "s": "1111"
    },
    {
        "s": "101023"
    },
    {
        "s": "25525511135"
    },
    {
        "s": "0000"
    },
    {
        "s": "19216811"
    },
    {
        "s": "010010"
    },
    {
        "s": "121212"
    },
    {
        "s": "1448383"
    },
    {
        "s": "11111"
    },
    {
        "s": "12345"
    },
    {
        "s": "9999"
    }
]
print(json.dumps(tests))
