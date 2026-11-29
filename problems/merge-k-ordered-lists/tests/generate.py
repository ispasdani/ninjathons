"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"lists": [[1, 4, 5], [1, 3, 4], [2, 6]]},
    {"lists": [[], [1]]},
    {"lists": [[1], [2], [3]]},
    {"lists": [[1, 2, 3]]},
    {"lists": [[], [], []]},
    {"lists": [[1, 5], [2, 4], [3, 6]]},
    {"lists": [[-1, 0, 2], [0, 1, 3], [1, 2]]},
    {"lists": [[1, 1, 1], [2, 2, 2]]},
    {"lists": [list(range(i, i + 5)) for i in range(6)]},
    {"lists": [[rng.randint(0, 20) for _ in range(rng.randint(0, 8))] for __ in range(5)]},
]
print(json.dumps(tests))
