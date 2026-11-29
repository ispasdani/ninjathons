"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"firstList": [[0, 2], [5, 10], [13, 23], [24, 25]], "secondList": [[1, 5], [8, 12], [15, 24], [25, 26]]},
    {"firstList": [[1, 3]], "secondList": [[2, 4]]},
    {"firstList": [], "secondList": [[1, 2]]},
    {"firstList": [[1, 2]], "secondList": []},
    {"firstList": [[1, 5]], "secondList": [[5, 5]]},
    {"firstList": [[1, 7]], "secondList": [[3, 3], [5, 5]]},
    {"firstList": [[0, 1], [2, 3]], "secondList": [[1, 2]]},
    {"firstList": [[10, 20]], "secondList": [[0, 5]]},
    {"firstList": [[1, 10]], "secondList": [[2, 3], [5, 7], [9, 12]]},
    {"firstList": [[0, 2], [5, 10], [13, 23], [24, 25]], "secondList": [[1, 5], [8, 12], [15, 24], [25, 26]]},
]
print(json.dumps(tests))
