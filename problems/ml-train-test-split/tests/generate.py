"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "n": 15,
        "testRatioMilli": 1079,
        "seed": 1982344002
    },
    {
        "n": 13,
        "testRatioMilli": 4942,
        "seed": 1231319029
    },
    {
        "n": 32,
        "testRatioMilli": 847,
        "seed": 2144107959
    },
    {
        "n": 25,
        "testRatioMilli": 6477,
        "seed": 1746781348
    },
    {
        "n": 34,
        "testRatioMilli": 6280,
        "seed": 702838558
    },
    {
        "n": 48,
        "testRatioMilli": 5054,
        "seed": 133251617
    },
    {
        "n": 38,
        "testRatioMilli": 7228,
        "seed": 1224874807
    },
    {
        "n": 45,
        "testRatioMilli": 2030,
        "seed": 1679810150
    },
    {
        "n": 4,
        "testRatioMilli": 8289,
        "seed": 2055395931
    },
    {
        "n": 26,
        "testRatioMilli": 219,
        "seed": 1528732037
    },
    {
        "n": 10,
        "testRatioMilli": 3751,
        "seed": 1697504967
    },
    {
        "n": 38,
        "testRatioMilli": 8692,
        "seed": 1981182343
    }
]
print(json.dumps(tests))
