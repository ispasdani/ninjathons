"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'gets': [1, 2, 3], 'cacheKeys': [1], 'cacheVals': [10], 'dbKeys': [2, 3], 'dbVals': [20, 30]}, {'gets': [], 'cacheKeys': [], 'cacheVals': [], 'dbKeys': [], 'dbVals': []}, {'gets': [5], 'cacheKeys': [5], 'cacheVals': [1], 'dbKeys': [], 'dbVals': []}, {'gets': [5], 'cacheKeys': [], 'cacheVals': [], 'dbKeys': [5], 'dbVals': [2]}, {'gets': [1, 1], 'cacheKeys': [1], 'cacheVals': [9], 'dbKeys': [1], 'dbVals': [1]}, {'gets': [2, 3, 4], 'cacheKeys': [2], 'cacheVals': [100], 'dbKeys': [3, 4], 'dbVals': [30, 40]}, {'gets': [7], 'cacheKeys': [], 'cacheVals': [], 'dbKeys': [], 'dbVals': []}, {'gets': [1, 2, 3], 'cacheKeys': [1, 2], 'cacheVals': [11, 22], 'dbKeys': [2, 3], 'dbVals': [222, 33]}, {'gets': [9, 8], 'cacheKeys': [8], 'cacheVals': [80], 'dbKeys': [9], 'dbVals': [90]}, {'gets': [4, 5, 6], 'cacheKeys': [4, 5, 6], 'cacheVals': [1, 2, 3], 'dbKeys': [4, 5, 6], 'dbVals': [9, 9, 9]}, {'gets': [1], 'cacheKeys': [2], 'cacheVals': [0], 'dbKeys': [1], 'dbVals': [42]}]
print(json.dumps(tests))
