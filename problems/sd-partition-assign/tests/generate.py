"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'nPartitions': 5, 'consumerIds': ['c2', 'c1']}, {'nPartitions': 0, 'consumerIds': ['a']}, {'nPartitions': 3, 'consumerIds': []}, {'nPartitions': 1, 'consumerIds': ['solo']}, {'nPartitions': 4, 'consumerIds': ['b', 'a']}, {'nPartitions': 6, 'consumerIds': ['x', 'y', 'z']}, {'nPartitions': 2, 'consumerIds': ['a', 'b', 'c']}, {'nPartitions': 7, 'consumerIds': ['m']}, {'nPartitions': 3, 'consumerIds': ['z', 'y', 'x']}, {'nPartitions': 10, 'consumerIds': ['c1', 'c2']}, {'nPartitions': 5, 'consumerIds': ['alpha', 'beta', 'gamma']}]
print(json.dumps(tests))
