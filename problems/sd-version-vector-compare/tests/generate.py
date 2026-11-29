"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'a': [1, 2], 'b': [2, 3]}, {'a': [1, 1], 'b': [1, 1]}, {'a': [3, 1], 'b': [1, 3]}, {'a': [0], 'b': [1]}, {'a': [5, 5], 'b': [3, 4]}, {'a': [2, 2, 2], 'b': [2, 2, 2]}, {'a': [1, 0], 'b': [0, 1]}, {'a': [4, 4], 'b': [4, 5]}, {'a': [1, 2, 3], 'b': [1, 2, 4]}, {'a': [2, 1], 'b': [1, 2]}, {'a': [7, 0, 3], 'b': [7, 1, 3]}]
print(json.dumps(tests))
