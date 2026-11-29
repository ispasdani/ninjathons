"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'weights': [5, 1, 1], 'requestCount': 7}, {'weights': [1, 1], 'requestCount': 4}, {'weights': [3], 'requestCount': 5}, {'weights': [2, 2], 'requestCount': 6}, {'weights': [4, 2, 1], 'requestCount': 10}, {'weights': [1, 2, 3], 'requestCount': 6}, {'weights': [10, 1], 'requestCount': 12}, {'weights': [1], 'requestCount': 0}, {'weights': [5, 5], 'requestCount': 8}, {'weights': [7, 3, 3], 'requestCount': 13}, {'weights': [2, 1, 1, 1], 'requestCount': 9}]
print(json.dumps(tests))
