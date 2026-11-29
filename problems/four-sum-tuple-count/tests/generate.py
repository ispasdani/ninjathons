"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"a": [1, 2], "b": [-2, -1], "c": [-1, 2], "d": [0, 2]},
    {"a": [0], "b": [0], "c": [0], "d": [0]},
    {"a": [-1, -1], "b": [1, 1], "c": [0, 0], "d": [0, 0]},
    {"a": [5], "b": [-5], "c": [0], "d": [0]},
    {"a": [1, 2, 3], "b": [-1, -2, -3], "c": [0, 1, -1], "d": [0, -1, 1]},
    {"a": [3, 3], "b": [3, 3], "c": [-3, -3], "d": [-3, -3]},
    {"a": [2], "b": [2], "c": [2], "d": [-6]},
    {"a": [-1, 0], "b": [1, 0], "c": [0, -1], "d": [0, 1]},
    {"a": [1, 2], "b": [-2, -1], "c": [-1, 2], "d": [0, 2]},
    {"a": [rng.randint(-5, 5) for _ in range(4)], "b": [rng.randint(-5, 5) for _ in range(4)], "c": [rng.randint(-5, 5) for _ in range(4)], "d": [rng.randint(-5, 5) for _ in range(4)]},
]
print(json.dumps(tests))
