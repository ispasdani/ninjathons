"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'max': 2, 'ops': [0, 0, 0, 1, 0]}, {'max': 1, 'ops': [0, 0, 1, 0]}, {'max': 3, 'ops': [0, 0, 0, 0, 1, 1]}, {'max': 2, 'ops': [1, 1, 0]}, {'max': 1, 'ops': [1, 1, 1]}, {'max': 5, 'ops': [0, 0, 0, 0, 0, 0]}, {'max': 2, 'ops': [0, 1, 0, 1, 0]}, {'max': 3, 'ops': []}, {'max': 2, 'ops': [0, 0, 1, 0, 0]}, {'max': 4, 'ops': [0, 1, 0, 1, 0, 1, 0]}, {'max': 1, 'ops': [0, 1, 0, 1, 0, 1]}]
print(json.dumps(tests))
