"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'nServers': 3, 'sessionIds': ['ab', 'ba']}, {'nServers': 1, 'sessionIds': ['x', 'y']}, {'nServers': 5, 'sessionIds': []}, {'nServers': 4, 'sessionIds': ['sess1', 'sess1', 'sess2']}, {'nServers': 10, 'sessionIds': ['A', 'B', 'C']}, {'nServers': 7, 'sessionIds': ['user-42']}, {'nServers': 2, 'sessionIds': ['aa', 'ab']}, {'nServers': 6, 'sessionIds': ['demo', 'test', 'demo']}, {'nServers': 8, 'sessionIds': ['!', '@']}, {'nServers': 3, 'sessionIds': ['xy', 'yx', 'xx']}, {'nServers': 100, 'sessionIds': ['long-session-id']}]
print(json.dumps(tests))
