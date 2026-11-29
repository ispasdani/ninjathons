"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'size': 2, 'ops': [0, 0, 0, 1, 0], 'ids': [0]}, {'size': 1, 'ops': [0, 1, 0], 'ids': [0]}, {'size': 3, 'ops': [0, 0, 0, 0], 'ids': []}, {'size': 2, 'ops': [0, 0, 1, 1, 0, 0], 'ids': [0, 1]}, {'size': 2, 'ops': [0, 1, 1, 0], 'ids': [0, 0]}, {'size': 4, 'ops': [0, 0, 1, 0], 'ids': [1]}, {'size': 1, 'ops': [0, 0], 'ids': []}, {'size': 3, 'ops': [0, 1, 0, 1, 0], 'ids': [0, 2]}, {'size': 2, 'ops': [1, 0], 'ids': [0]}, {'size': 5, 'ops': [0, 0, 0, 1, 0, 1, 0], 'ids': [0, 2]}, {'size': 2, 'ops': [0, 1, 1, 1, 0], 'ids': [0, 0, 0]}]
print(json.dumps(tests))
