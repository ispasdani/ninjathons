"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"heightMap": [[3, 3, 3, 3], [3, 1, 2, 3], [3, 3, 3, 3]]},
    {"heightMap": [[1, 1], [1, 1]]},
    {"heightMap": [[5, 5, 5], [5, 2, 5], [5, 5, 5]]},
    {"heightMap": [[3, 3], [3, 0]]},
    {"heightMap": [[1, 4, 1], [4, 0, 4], [1, 4, 1]]},
    {"heightMap": [[2, 2, 2], [2, 1, 2], [2, 2, 2]]},
    {"heightMap": [[10, 8, 10], [8, 5, 8], [10, 8, 10]]},
    {"heightMap": [[4, 4, 4, 4], [4, 1, 2, 4], [4, 2, 1, 4], [4, 4, 4, 4]]},
    {"heightMap": [[rng.randint(0, 5) for _ in range(5)] for __ in range(5)]},
    {"heightMap": [[3, 0, 3], [0, 0, 0], [3, 0, 3]]},
]
print(json.dumps(tests))
