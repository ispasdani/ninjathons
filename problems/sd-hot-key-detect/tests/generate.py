"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'keys': [1, 2, 1, 3, 1, 2], 'threshold': 2}, {'keys': [], 'threshold': 1}, {'keys': [5], 'threshold': 1}, {'keys': [1, 1, 1], 'threshold': 3}, {'keys': [1, 1, 1], 'threshold': 4}, {'keys': [3, 3, 2, 2, 2], 'threshold': 2}, {'keys': [9, 8, 7, 9, 8, 9], 'threshold': 2}, {'keys': [1, 2, 3, 4], 'threshold': 1}, {'keys': [4, 4, 5, 5, 5], 'threshold': 2}, {'keys': [2, 2, 2, 2], 'threshold': 2}, {'keys': [10, 11, 10, 11, 12], 'threshold': 3}]
print(json.dumps(tests))
