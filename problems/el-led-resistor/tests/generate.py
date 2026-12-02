"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "vSupplyMilli": 3300,
        "vLedMilli": 1800,
        "iLedMilli": 20
    },
    {
        "vSupplyMilli": 5000,
        "vLedMilli": 2100,
        "iLedMilli": 15
    },
    {
        "vSupplyMilli": 12000,
        "vLedMilli": 3000,
        "iLedMilli": 25
    },
    {
        "vSupplyMilli": 3000,
        "vLedMilli": 2999,
        "iLedMilli": 1
    },
    {
        "vSupplyMilli": 3000,
        "vLedMilli": 3000,
        "iLedMilli": 10
    },
    {
        "vSupplyMilli": 5000,
        "vLedMilli": 1000,
        "iLedMilli": 1
    },
    {
        "vSupplyMilli": 1800,
        "vLedMilli": 1400,
        "iLedMilli": 2
    },
    {
        "vSupplyMilli": 4096,
        "vLedMilli": 2000,
        "iLedMilli": 7
    },
    {
        "vSupplyMilli": 2500,
        "vLedMilli": 1900,
        "iLedMilli": 100
    },
    {
        "vSupplyMilli": 10000,
        "vLedMilli": 0,
        "iLedMilli": 50
    },
    {
        "vSupplyMilli": 2700,
        "vLedMilli": 1600,
        "iLedMilli": 3
    },
    {
        "vSupplyMilli": 500,
        "vLedMilli": 2000,
        "iLedMilli": 5
    }
]
print(json.dumps(tests))
