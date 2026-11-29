"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'batchIds': ['a', 'b', 'a', 'c'], 'processed': ['b']}, {'batchIds': [], 'processed': []}, {'batchIds': ['x'], 'processed': ['x']}, {'batchIds': ['x'], 'processed': []}, {'batchIds': ['a', 'a'], 'processed': []}, {'batchIds': ['1', '2', '3'], 'processed': ['2', '4']}, {'batchIds': ['k', 'k', 'j'], 'processed': ['k']}, {'batchIds': ['p', 'q', 'p'], 'processed': ['r']}, {'batchIds': ['dup', 'dup', 'dup'], 'processed': []}, {'batchIds': ['a', 'b', 'c', 'b'], 'processed': ['b']}, {'batchIds': ['z'], 'processed': ['a', 'b']}]
print(json.dumps(tests))
