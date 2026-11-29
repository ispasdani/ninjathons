"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'capacity': 2, 'ops': [0, 0, 0, 1, 1], 'vals': [1, 2, 3]}, {'capacity': 1, 'ops': [0, 1, 0], 'vals': [5, 9]}, {'capacity': 0, 'ops': [0, 1], 'vals': [1]}, {'capacity': 3, 'ops': [0, 0, 0, 0, 1, 1, 1], 'vals': [1, 2, 3, 4]}, {'capacity': 2, 'ops': [1], 'vals': []}, {'capacity': 2, 'ops': [0, 1, 0, 1], 'vals': [7, 8]}, {'capacity': 5, 'ops': [0, 0, 1, 0, 1, 1], 'vals': [1, 2, 3, 4]}, {'capacity': 1, 'ops': [0, 0, 1, 1], 'vals': [1, 2]}, {'capacity': 4, 'ops': [0, 1, 0, 1, 0, 1], 'vals': [10, 20, 30]}, {'capacity': 2, 'ops': [0, 0, 1, 0, 0, 1], 'vals': [1, 2, 3, 4]}, {'capacity': 3, 'ops': [1, 1, 1], 'vals': []}]
print(json.dumps(tests))
