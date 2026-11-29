"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'fromCounts': [8, 2], 'toCounts': [5, 5]}, {'fromCounts': [3, 3], 'toCounts': [3, 3]}, {'fromCounts': [0, 6], 'toCounts': [3, 3]}, {'fromCounts': [1, 2, 3], 'toCounts': [2, 2, 2]}, {'fromCounts': [10], 'toCounts': [10]}, {'fromCounts': [4, 1, 1], 'toCounts': [2, 2, 2]}, {'fromCounts': [7, 0, 3], 'toCounts': [4, 3, 3]}, {'fromCounts': [2, 2, 2, 2], 'toCounts': [1, 1, 3, 3]}, {'fromCounts': [5, 5, 0], 'toCounts': [2, 4, 4]}, {'fromCounts': [1, 1, 1, 1, 6], 'toCounts': [2, 2, 2, 2, 2]}, {'fromCounts': [9, 1], 'toCounts': [1, 9]}]
print(json.dumps(tests))
