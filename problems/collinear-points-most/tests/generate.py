"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"points": [[1, 1], [2, 2], [3, 3]]},
    {"points": [[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]]},
    {"points": [[0, 0]]},
    {"points": [[0, 0], [1, 1]]},
    {"points": [[1, 2], [2, 4], [3, 6], [3, 2]]},
    {"points": [[0, 0], [0, 1], [0, 2], [1, 0]]},
    {"points": [[1, 1], [1, 2], [1, 3], [2, 1]]},
    {"points": [[i, i * 2] for i in range(8)]},
    {"points": [[rng.randint(-10, 10), rng.randint(-10, 10)] for _ in range(20)]},
    {"points": [[0, 0], [1, 1], [2, 2], [3, 3], [0, 1]]},
]
print(json.dumps(tests))
