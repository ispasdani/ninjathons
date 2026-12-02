"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "url": "//cdn"
    },
    {
        "url": "http://z"
    },
    {
        "url": "ftp://x"
    },
    {
        "url": "https://a.b"
    },
    {
        "url": "//cdn"
    },
    {
        "url": "ftp://x"
    },
    {
        "url": "https://a.b"
    },
    {
        "url": "https://a.b"
    },
    {
        "url": "https://a.b"
    },
    {
        "url": "//cdn"
    },
    {
        "url": "/path"
    },
    {
        "url": "/path"
    }
]
print(json.dumps(tests))
