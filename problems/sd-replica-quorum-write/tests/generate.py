"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'n': 5, 'ack': [1, 1, 0, 1, 0], 'w': 3}, {'n': 3, 'ack': [1, 1, 1], 'w': 2}, {'n': 4, 'ack': [0, 0, 0, 0], 'w': 1}, {'n': 1, 'ack': [1], 'w': 1}, {'n': 6, 'ack': [1, 0, 1, 0, 1, 0], 'w': 4}, {'n': 2, 'ack': [1, 0], 'w': 2}, {'n': 5, 'ack': [1, 1, 1, 0, 0], 'w': 3}, {'n': 3, 'ack': [1, 0, 0], 'w': 1}, {'n': 8, 'ack': [1, 1, 1, 1, 1, 0, 0, 0], 'w': 5}, {'n': 4, 'ack': [1, 1, 0, 0], 'w': 3}, {'n': 7, 'ack': [0, 1, 1, 1, 1, 0, 1], 'w': 5}]
print(json.dumps(tests))
