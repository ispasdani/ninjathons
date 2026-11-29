"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'ops': [2, 0, 2, 1, 2], 'server': [0, 1, 0, 1, 0], 'nServers': 2}, {'ops': [2, 2], 'server': [0, 0], 'nServers': 1}, {'ops': [0, 2], 'server': [0, 0], 'nServers': 1}, {'ops': [2, 2, 2], 'server': [0, 0, 0], 'nServers': 3}, {'ops': [0, 0, 2], 'server': [0, 1, 0], 'nServers': 3}, {'ops': [1, 2], 'server': [0, 0], 'nServers': 2}, {'ops': [2, 0, 2, 1, 2, 2], 'server': [0, 0, 0, 0, 0, 0], 'nServers': 2}, {'ops': [2], 'server': [0], 'nServers': 4}, {'ops': [0, 1, 0, 1, 2], 'server': [0, 1, 0, 1, 0], 'nServers': 2}, {'ops': [2, 2, 0, 2], 'server': [0, 0, 1, 0], 'nServers': 2}, {'ops': [2, 2, 2, 2], 'server': [0, 0, 0, 0], 'nServers': 3}]
print(json.dumps(tests))
