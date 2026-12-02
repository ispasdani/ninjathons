"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "items": [
            "red",
            "cyan",
            "pine",
            "blue",
            "magenta",
            "blue"
        ]
    },
    {
        "items": [
            "yellow",
            "yellow",
            "green",
            "oak",
            "red",
            "oak",
            "red",
            "red",
            "green",
            "magenta",
            "cyan",
            "cyan",
            "pine"
        ]
    },
    {
        "items": [
            "yellow",
            "yellow",
            "cyan",
            "cyan",
            "blue",
            "red",
            "oak",
            "oak",
            "green",
            "green",
            "blue",
            "cyan",
            "green",
            "cyan"
        ]
    },
    {
        "items": [
            "green",
            "yellow",
            "green",
            "cyan",
            "oak",
            "green",
            "red",
            "pine",
            "blue",
            "yellow",
            "cyan",
            "cyan",
            "pine",
            "pine"
        ]
    },
    {
        "items": [
            "yellow",
            "oak",
            "green",
            "oak",
            "cyan",
            "oak",
            "cyan",
            "oak"
        ]
    },
    {
        "items": [
            "magenta",
            "green",
            "magenta",
            "oak",
            "pine",
            "blue",
            "blue",
            "red",
            "cyan",
            "magenta"
        ]
    },
    {
        "items": [
            "red",
            "oak",
            "oak",
            "cyan",
            "oak",
            "green",
            "magenta",
            "green",
            "blue",
            "magenta",
            "red",
            "cyan"
        ]
    },
    {
        "items": [
            "red",
            "cyan",
            "red"
        ]
    },
    {
        "items": [
            "blue",
            "pine",
            "magenta",
            "pine",
            "magenta",
            "yellow"
        ]
    },
    {
        "items": [
            "green",
            "blue",
            "magenta",
            "cyan",
            "cyan",
            "pine",
            "pine",
            "oak",
            "blue",
            "pine",
            "magenta",
            "yellow",
            "red"
        ]
    },
    {
        "items": [
            "oak",
            "yellow",
            "red",
            "magenta",
            "cyan",
            "red",
            "oak",
            "pine",
            "yellow",
            "magenta",
            "yellow",
            "cyan",
            "green"
        ]
    },
    {
        "items": [
            "oak",
            "yellow",
            "yellow"
        ]
    }
]
print(json.dumps(tests))
