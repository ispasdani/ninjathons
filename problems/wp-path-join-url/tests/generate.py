"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "base": "root",
        "rel": "tail"
    },
    {
        "base": "root",
        "rel": "tail"
    },
    {
        "base": "/api",
        "rel": "tail"
    },
    {
        "base": "https://h.test/base/",
        "rel": "tail"
    },
    {
        "base": "/api",
        "rel": "/"
    },
    {
        "base": "/api",
        "rel": "tail"
    },
    {
        "base": "/api",
        "rel": "/seg"
    },
    {
        "base": "root",
        "rel": "/seg"
    },
    {
        "base": "root",
        "rel": "/"
    },
    {
        "base": "root",
        "rel": "/"
    },
    {
        "base": "root",
        "rel": "/seg"
    },
    {
        "base": "root",
        "rel": "tail"
    }
]
print(json.dumps(tests))
