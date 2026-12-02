"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "vinMilli": 12000,
        "r1": 4700,
        "r2": 10000
    },
    {
        "vinMilli": 3300,
        "r1": 10000,
        "r2": 22000
    },
    {
        "vinMilli": 5000,
        "r1": 1,
        "r2": 4
    },
    {
        "vinMilli": 999,
        "r1": 7,
        "r2": 3
    },
    {
        "vinMilli": 0,
        "r1": 100,
        "r2": 200
    },
    {
        "vinMilli": 65535,
        "r1": 0,
        "r2": 1
    },
    {
        "vinMilli": 1800,
        "r1": 330,
        "r2": 680
    },
    {
        "vinMilli": 4096,
        "r1": 1024,
        "r2": 3072
    },
    {
        "vinMilli": 2500,
        "r1": 5000,
        "r2": 5000
    },
    {
        "vinMilli": 10000,
        "r1": 2,
        "r2": 1
    },
    {
        "vinMilli": 777,
        "r1": 11,
        "r2": 22
    },
    {
        "vinMilli": 2000,
        "r1": 1000000,
        "r2": 1
    }
]
print(json.dumps(tests))
