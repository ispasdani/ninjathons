"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "dividend": 10,
        "divisor": 3
    },
    {
        "dividend": 7,
        "divisor": -3
    },
    {
        "dividend": 0,
        "divisor": 1
    },
    {
        "dividend": 1,
        "divisor": 1
    },
    {
        "dividend": -2147483648,
        "divisor": -1
    },
    {
        "dividend": 2147483647,
        "divisor": 2
    },
    {
        "dividend": -100,
        "divisor": 3
    },
    {
        "dividend": 15,
        "divisor": -2
    },
    {
        "dividend": 29709,
        "divisor": 42
    },
    {
        "dividend": 100,
        "divisor": -7
    },
    {
        "dividend": -99,
        "divisor": 11
    }
]
print(json.dumps(tests))
