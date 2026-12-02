"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "size": 979,
        "header": "bytes=-10"
    },
    {
        "size": 4569,
        "header": "invalid"
    },
    {
        "size": 4991,
        "header": "bytes=-10"
    },
    {
        "size": 1684,
        "header": "BYTES=1-3"
    },
    {
        "size": 2765,
        "header": "bytes=5-15"
    },
    {
        "size": 2083,
        "header": "bytes=5-15"
    },
    {
        "size": 2598,
        "header": "bytes=5-15"
    },
    {
        "size": 4263,
        "header": "invalid"
    },
    {
        "size": 2182,
        "header": "invalid"
    },
    {
        "size": 923,
        "header": "BYTES=1-3"
    },
    {
        "size": 1746,
        "header": "bytes=5-15"
    },
    {
        "size": 3349,
        "header": "bytes=0-9"
    }
]
print(json.dumps(tests))
