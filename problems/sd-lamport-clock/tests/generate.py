"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'ops': [0, 1, 2, 0], 'times': [0, 0, 5, 0]}, {'ops': [0, 0], 'times': [0, 0]}, {'ops': [1, 1], 'times': [0, 0]}, {'ops': [2], 'times': [10]}, {'ops': [0, 2, 1, 0], 'times': [0, 3, 0, 0]}, {'ops': [], 'times': []}, {'ops': [2, 2], 'times': [1, 1]}, {'ops': [0, 1, 0], 'times': [0, 0, 0]}, {'ops': [2, 0, 2], 'times': [7, 0, 0]}, {'ops': [1, 2, 1, 0], 'times': [0, 4, 0, 0]}, {'ops': [0, 0, 0, 0], 'times': [0, 0, 0, 0]}]
print(json.dumps(tests))
