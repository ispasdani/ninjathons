"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "tasks": [
            "solo"
        ]
    },
    {
        "tasks": [
            "a",
            "b",
            "c"
        ]
    },
    {
        "tasks": [
            "t0",
            "t1",
            "t2",
            "t3",
            "t4",
            "t5"
        ]
    },
    {
        "tasks": [
            "a",
            "b",
            "c",
            "e",
            "f",
            "g",
            "h"
        ]
    },
    {
        "tasks": [
            "x",
            "y"
        ]
    },
    {
        "tasks": [
            "a",
            "b",
            "c",
            "d"
        ]
    },
    {
        "tasks": [
            "p0",
            "p1",
            "p2",
            "p3"
        ]
    },
    {
        "tasks": [
            "p0",
            "p1",
            "p2",
            "p3",
            "p4"
        ]
    },
    {
        "tasks": [
            "a",
            "b",
            "f"
        ]
    },
    {
        "tasks": [
            "w",
            "y"
        ]
    },
    {
        "tasks": [
            "only"
        ]
    }
]
print(json.dumps(tests))
