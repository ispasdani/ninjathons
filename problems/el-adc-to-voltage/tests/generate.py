"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "code": 1023,
        "bits": 10,
        "vrefMilli": 3300
    },
    {
        "code": 2048,
        "bits": 12,
        "vrefMilli": 5000
    },
    {
        "code": 1,
        "bits": 1,
        "vrefMilli": 1800
    },
    {
        "code": 32767,
        "bits": 15,
        "vrefMilli": 10000
    },
    {
        "code": 100,
        "bits": 8,
        "vrefMilli": 3300
    },
    {
        "code": 0,
        "bits": 10,
        "vrefMilli": 4096
    },
    {
        "code": 255,
        "bits": 8,
        "vrefMilli": 5000
    },
    {
        "code": 500,
        "bits": 11,
        "vrefMilli": 2700
    },
    {
        "code": 7,
        "bits": 3,
        "vrefMilli": 800
    },
    {
        "code": 4095,
        "bits": 12,
        "vrefMilli": 3300
    },
    {
        "code": 31,
        "bits": 5,
        "vrefMilli": 12000
    },
    {
        "code": 63,
        "bits": 6,
        "vrefMilli": 1000
    }
]
print(json.dumps(tests))
