"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'ops': [0, 2, 1, 2], 'names': ['api', 'api', 'api', 'api'], 'addrs': ['1.2.3.4', '', '', '']}, {'ops': [2], 'names': ['x'], 'addrs': ['']}, {'ops': [0, 0, 2, 2], 'names': ['a', 'b', 'a', 'c'], 'addrs': ['10', '20', '', '']}, {'ops': [0, 1, 0, 2], 'names': ['s', 's', 's', 's'], 'addrs': ['1', '', '2', '']}, {'ops': [0, 2], 'names': ['db', 'db'], 'addrs': ['host:5432', '']}, {'ops': [1, 2], 'names': ['gone', 'gone'], 'addrs': ['', '']}, {'ops': [0, 0, 1, 2], 'names': ['x', 'y', 'x', 'y'], 'addrs': ['1', '2', '', '']}, {'ops': [0, 2, 0, 2], 'names': ['k', 'k', 'k', 'k'], 'addrs': ['v1', '', 'v2', '']}, {'ops': [2, 2, 2], 'names': ['a', 'b', 'a'], 'addrs': ['', '', '']}, {'ops': [0], 'names': ['solo'], 'addrs': ['127.0.0.1']}, {'ops': [0, 1, 1, 2], 'names': ['m', 'm', 'm', 'm'], 'addrs': ['9', '', '', '']}]
print(json.dumps(tests))
