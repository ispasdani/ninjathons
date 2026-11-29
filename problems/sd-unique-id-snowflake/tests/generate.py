"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {"timestamps": [1701], "machineIds": [7], "sequences": [42]},
    {"timestamps": [1, 2], "machineIds": [3, 4], "sequences": [5, 6]},
    {"timestamps": [], "machineIds": [], "sequences": []},
    {"timestamps": [1999], "machineIds": [99], "sequences": [9999]},
    {"timestamps": [0], "machineIds": [0], "sequences": [0]},
    {"timestamps": [12, 12], "machineIds": [1, 99], "sequences": [1, 1]},
    {"timestamps": [2000], "machineIds": [100], "sequences": [10000]},
    {"timestamps": [45, 90], "machineIds": [5, 6], "sequences": [7, 8]},
    {"timestamps": [500], "machineIds": [50], "sequences": [5000]},
    {"timestamps": [3, 3, 3], "machineIds": [1, 2, 3], "sequences": [4, 5, 6]},
    {"timestamps": [2026], "machineIds": [11], "sequences": [29]},
]
print(json.dumps(tests))
