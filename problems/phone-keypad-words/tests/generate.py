"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "digits": ""
    },
    {
        "digits": "2"
    },
    {
        "digits": "79"
    },
    {
        "digits": "23"
    },
    {
        "digits": "8"
    },
    {
        "digits": "222"
    },
    {
        "digits": "234"
    },
    {
        "digits": "72"
    },
    {
        "digits": "366"
    },
    {
        "digits": "636"
    },
    {
        "digits": "45"
    }
]
print(json.dumps(tests))
