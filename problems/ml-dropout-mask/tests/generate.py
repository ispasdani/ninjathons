"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "n": 11,
        "keepMilli": 7195,
        "seed": 464430637
    },
    {
        "n": 2,
        "keepMilli": 8408,
        "seed": 1338448139
    },
    {
        "n": 25,
        "keepMilli": 3420,
        "seed": 398876260
    },
    {
        "n": 37,
        "keepMilli": 4156,
        "seed": 1754245928
    },
    {
        "n": 39,
        "keepMilli": 5891,
        "seed": 755183387
    },
    {
        "n": 26,
        "keepMilli": 3411,
        "seed": 1565226374
    },
    {
        "n": 11,
        "keepMilli": 1667,
        "seed": 1515694093
    },
    {
        "n": 9,
        "keepMilli": 2451,
        "seed": 533371767
    },
    {
        "n": 26,
        "keepMilli": 4604,
        "seed": 1468940680
    },
    {
        "n": 12,
        "keepMilli": 4917,
        "seed": 1225089662
    },
    {
        "n": 27,
        "keepMilli": 9857,
        "seed": 772350206
    },
    {
        "n": 5,
        "keepMilli": 2823,
        "seed": 1914718687
    }
]
print(json.dumps(tests))
