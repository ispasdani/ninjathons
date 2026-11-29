"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"grid": [[0, 1, -1], [1, 0, -1], [1, 1, 1]]},
    {"grid": [[1, 1], [1, 1]]},
    {"grid": [[1, 0], [0, 1]]},
    {"grid": [[1, 1, 1], [0, 0, 0], [1, 1, 1]]},
    {"grid": [[2, 1], [1, 0]]},
    {"grid": [[0, 0, 0], [0, 0, 0], [0, 0, 0]]},
    {"grid": [[3, 3], [3, 3]]},
    {"grid": [[1, 2, 3], [0, 0, 0], [7, 6, 5]]},
    {"grid": [[rng.randint(0, 3) for _ in range(4)] for __ in range(4)]},
    {"grid": [[1, 0, 1], [1, 0, 1], [1, 1, 1]]},
]
print(json.dumps(tests))
