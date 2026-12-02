"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "a": "plain",
        "b": "\"etag1\""
    },
    {
        "a": "\"etag1\"",
        "b": "\"etag2\""
    },
    {
        "a": "\"etag1\"",
        "b": "etag1"
    },
    {
        "a": "W/\"etag1\"",
        "b": "\"etag2\""
    },
    {
        "a": "W/\"etag1\"",
        "b": "\"etag1\""
    },
    {
        "a": "plain",
        "b": "etag1"
    },
    {
        "a": "W/\"etag1\"",
        "b": "\"etag2\""
    },
    {
        "a": "W/\"etag1\"",
        "b": "\"etag1\""
    },
    {
        "a": "plain",
        "b": "\"etag1\""
    },
    {
        "a": "\"etag1\"",
        "b": "\"etag2\""
    },
    {
        "a": "W/\"etag1\"",
        "b": "etag1"
    },
    {
        "a": "plain",
        "b": "etag1"
    }
]
print(json.dumps(tests))
