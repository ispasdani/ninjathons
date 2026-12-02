"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "tokens": [
            "on",
            "mat",
            "a",
            "cat",
            "a",
            "the",
            "cat",
            "dog"
        ],
        "n": 1
    },
    {
        "tokens": [
            "sat",
            "the",
            "sat",
            "cat",
            "tree"
        ],
        "n": 3
    },
    {
        "tokens": [
            "a",
            "on",
            "tree",
            "mat",
            "dog"
        ],
        "n": 2
    },
    {
        "tokens": [
            "tree",
            "fast"
        ],
        "n": 1
    },
    {
        "tokens": [
            "tree",
            "a",
            "a"
        ],
        "n": 2
    },
    {
        "tokens": [
            "dog",
            "mat",
            "tree"
        ],
        "n": 1
    },
    {
        "tokens": [
            "tree",
            "a",
            "sat",
            "the",
            "on",
            "fast",
            "fast",
            "sat",
            "sat"
        ],
        "n": 2
    },
    {
        "tokens": [
            "a",
            "tree",
            "the",
            "ran",
            "mat",
            "a"
        ],
        "n": 2
    },
    {
        "tokens": [
            "mat",
            "cat",
            "tree"
        ],
        "n": 3
    },
    {
        "tokens": [
            "mat",
            "a",
            "cat",
            "mat",
            "the",
            "fast"
        ],
        "n": 1
    },
    {
        "tokens": [
            "ran",
            "a",
            "mat",
            "the",
            "on",
            "tree",
            "fast"
        ],
        "n": 3
    },
    {
        "tokens": [
            "mat",
            "sat",
            "dog",
            "a",
            "tree",
            "cat",
            "dog",
            "ran",
            "fast",
            "on"
        ],
        "n": 2
    }
]
print(json.dumps(tests))
