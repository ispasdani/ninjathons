"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"grid": [[0, 1], [1, 0]]},
    {"grid": [[0, 1, 0], [0, 0, 0], [0, 1, 0]]},
    {"grid": [[1, 1, 0], [0, 0, 0], [0, 0, 1]]},
    {"grid": [[1, 0], [0, 1]]},
    {"grid": [[1, 0, 0], [0, 0, 0], [0, 0, 1]]},
    {"grid": [[1, 1, 0, 0], [0, 0, 0, 0], [0, 0, 1, 1]]},
    {"grid": [[0, 0, 1], [0, 0, 0], [1, 0, 0]]},
    {"grid": [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 0, 1]]},
    {"grid": [[1, 1, 0], [1, 0, 0], [0, 0, 1]]},
    {"grid": [[1, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 1]]},
]
print(json.dumps(tests))
