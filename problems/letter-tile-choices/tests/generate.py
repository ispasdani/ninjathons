"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "tiles": "A"
    },
    {
        "tiles": "AB"
    },
    {
        "tiles": "AAB"
    },
    {
        "tiles": "ABC"
    },
    {
        "tiles": "AA"
    },
    {
        "tiles": "AAAA"
    },
    {
        "tiles": "ABCDE"
    },
    {
        "tiles": "AABB"
    },
    {
        "tiles": "accebe"
    },
    {
        "tiles": "ccccc"
    },
    {
        "tiles": "CC"
    }
]
print(json.dumps(tests))
