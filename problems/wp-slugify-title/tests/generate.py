"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "title": "API"
    },
    {
        "title": "User"
    },
    {
        "title": "User test Hello User"
    },
    {
        "title": "test Post"
    },
    {
        "title": "Hello test Hello"
    },
    {
        "title": "Post Post Post User"
    },
    {
        "title": "test test test"
    },
    {
        "title": "User"
    },
    {
        "title": "API API"
    },
    {
        "title": "API test API"
    },
    {
        "title": "API User User"
    },
    {
        "title": "Hello test API API"
    }
]
print(json.dumps(tests))
