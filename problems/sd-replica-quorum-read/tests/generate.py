"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'values': [3, 3, 7, 3], 'valid': [True, True, True, False], 'r': 3}, {'values': [1, 2, 1], 'valid': [True, True, True], 'r': 3}, {'values': [5, 5, 6, 5], 'valid': [True, False, True, True], 'r': 2}, {'values': [1, 2], 'valid': [True, False], 'r': 2}, {'values': [4, 4, 4], 'valid': [True, True, True], 'r': 3}, {'values': [1, 1, 2, 2], 'valid': [True, True, True, True], 'r': 4}, {'values': [9], 'valid': [True], 'r': 1}, {'values': [1, 2, 3], 'valid': [False, False, False], 'r': 1}, {'values': [7, 7, 8, 7], 'valid': [True, True, True, True], 'r': 3}, {'values': [2, 2, 2, 3], 'valid': [True, False, True, True], 'r': 3}, {'values': [1, 2, 1, 2], 'valid': [True, True, True, True], 'r': 4}]
print(json.dumps(tests))
