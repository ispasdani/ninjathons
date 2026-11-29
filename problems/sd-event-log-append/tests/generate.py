"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'ops': [0, 0, 1, 1], 'payloads': [10, 20, 0, 1]}, {'ops': [], 'payloads': []}, {'ops': [0], 'payloads': [7]}, {'ops': [1], 'payloads': [0]}, {'ops': [0, 1, 0, 1], 'payloads': [1, 0, 2, 1]}, {'ops': [1, 1], 'payloads': [5, -1]}, {'ops': [0, 0, 0, 1, 1, 1], 'payloads': [3, 4, 5, 0, 2, 9]}, {'ops': [0, 1, 0, 1], 'payloads': [100, 0, 200, 1]}, {'ops': [1], 'payloads': [99]}, {'ops': [0, 0, 1], 'payloads': [8, 9, 1]}, {'ops': [0, 1, 0, 1, 1], 'payloads': [11, 0, 22, 0, 1]}]
print(json.dumps(tests))
