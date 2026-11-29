"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"envelopes": [[5, 4], [6, 4], [6, 7], [2, 3]]},
    {"envelopes": [[1, 1], [1, 1]]},
    {"envelopes": [[1, 2], [2, 3], [3, 4]]},
    {"envelopes": [[4, 5], [5, 6], [3, 3]]},
    {"envelopes": [[1, 10], [2, 9], [3, 8], [4, 7]]},
    {"envelopes": [[6, 7], [5, 6], [4, 5]]},
    {"envelopes": [[2, 2], [3, 3], [4, 4]]},
    {"envelopes": [[10, 1], [9, 2], [8, 3], [7, 4]]},
    {"envelopes": [[i, rng.randint(1, 20)] for i in range(1, 12)]},
    {"envelopes": [[rng.randint(1, 30), rng.randint(1, 30)] for _ in range(15)]},
]
print(json.dumps(tests))
