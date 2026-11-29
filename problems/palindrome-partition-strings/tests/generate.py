"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "s": "a"
    },
    {
        "s": "racecar"
    },
    {
        "s": "aab"
    },
    {
        "s": "aaa"
    },
    {
        "s": "abc"
    },
    {
        "s": "abba"
    },
    {
        "s": "abb"
    },
    {
        "s": "acbbcac"
    },
    {
        "s": "aaaaaa"
    },
    {
        "s": "aaaa"
    },
    {
        "s": "aba"
    }
]
print(json.dumps(tests))
