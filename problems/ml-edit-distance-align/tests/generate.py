"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "a": "ecced",
        "b": "ecebeba"
    },
    {
        "a": "",
        "b": ""
    },
    {
        "a": "cdbbd",
        "b": "dcece"
    },
    {
        "a": "d",
        "b": "c"
    },
    {
        "a": "deeecddd",
        "b": "c"
    },
    {
        "a": "ea",
        "b": "abed"
    },
    {
        "a": "dbcebbd",
        "b": "cecccb"
    },
    {
        "a": "bbbadcae",
        "b": "cbecc"
    },
    {
        "a": "bbcaa",
        "b": "bbcaea"
    },
    {
        "a": "aeeadd",
        "b": "caca"
    },
    {
        "a": "aeae",
        "b": "ebaaee"
    },
    {
        "a": "a",
        "b": "baa"
    }
]
print(json.dumps(tests))
