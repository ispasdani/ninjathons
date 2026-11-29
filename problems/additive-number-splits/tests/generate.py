"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "num": "101"
    },
    {
        "num": "1203"
    },
    {
        "num": "112358"
    },
    {
        "num": "199100"
    },
    {
        "num": "102"
    },
    {
        "num": "3264343"
    },
    {
        "num": "8206"
    },
    {
        "num": "11658"
    },
    {
        "num": "1111"
    },
    {
        "num": "123"
    },
    {
        "num": "199001"
    }
]
print(json.dumps(tests))
