"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "text": "mat sat mat!"
    },
    {
        "text": "a fast  mix"
    },
    {
        "text": "tree dog tree the dog tree tree sat!"
    },
    {
        "text": "tree cat dog cat ran fast,"
    },
    {
        "text": "on dog the the!"
    },
    {
        "text": "dog tree ran!"
    },
    {
        "text": "cat ran dog dog ran mat sat!"
    },
    {
        "text": "ran ran the ran cat tree,"
    },
    {
        "text": "sat sat ran dog,"
    },
    {
        "text": "fast ran ran cat  mix"
    },
    {
        "text": "ran cat!"
    },
    {
        "text": "sat tree the fast  mix"
    }
]
print(json.dumps(tests))
