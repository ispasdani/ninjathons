"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "qs": "x=0&b=8"
    },
    {
        "qs": "b=0&x=7&a=5"
    },
    {
        "qs": "b=1&a=5"
    },
    {
        "qs": "x=7&y=3&y=8&x=6"
    },
    {
        "qs": "y=8"
    },
    {
        "qs": "y=7&b=5"
    },
    {
        "qs": "x=7&y=3&y=5"
    },
    {
        "qs": "a=1&x=4&y=5"
    },
    {
        "qs": "y=4&x=7&b=4&y=0&y=3&y=4"
    },
    {
        "qs": "y=8&a=1"
    },
    {
        "qs": "x=2"
    },
    {
        "qs": "a=7&b=3&y=5&a=2&y=7&b=8&b=6&x=1"
    }
]
print(json.dumps(tests))
