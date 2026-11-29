"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "times": [
            1,
            100,
            3001,
            3002
        ]
    },
    {
        "times": [
            0,
            100,
            200,
            300,
            400,
            500,
            600,
            700,
            800,
            900,
            1000,
            1100,
            1200,
            1300,
            1400,
            1500,
            1600,
            1700,
            1800,
            1900
        ]
    },
    {
        "times": [
            1,
            2,
            3,
            4,
            5,
            3000,
            3001
        ]
    },
    {
        "times": [
            50,
            100,
            150,
            200
        ]
    },
    {
        "times": [
            1,
            1,
            1,
            10000
        ]
    },
    {
        "times": [
            410,
            557,
            1027,
            1175,
            1437,
            1538,
            1939
        ]
    },
    {
        "times": [
            341,
            662,
            931,
            1294,
            1573,
            2014,
            2401,
            2790,
            2807,
            2863,
            2869,
            2990
        ]
    },
    {
        "times": [
            395,
            527,
            764,
            1059,
            1278,
            1467,
            1916
        ]
    },
    {
        "times": [
            72,
            156,
            412,
            481,
            590
        ]
    },
    {
        "times": [
            502,
            877,
            1209,
            1444,
            1475,
            1490,
            1832,
            1882,
            2247,
            2471
        ]
    },
    {
        "times": [
            497,
            637,
            701,
            900,
            1149,
            1266,
            1348,
            1820,
            2003,
            2120
        ]
    }
]
print(json.dumps(tests))
