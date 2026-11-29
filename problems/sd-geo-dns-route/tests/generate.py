"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'userRegions': ['us', 'eu', 'ap'], 'userRegion': 'us', 'latency': [50, 40, 60]}, {'userRegions': ['a', 'b'], 'userRegion': 'x', 'latency': [5, 5]}, {'userRegions': ['lon'], 'userRegion': 'lon', 'latency': [10]}, {'userRegions': ['z', 'y'], 'userRegion': 'a', 'latency': [3, 7]}, {'userRegions': ['m', 'n', 'o'], 'userRegion': 'm', 'latency': [1, 2, 3]}, {'userRegions': ['eu-west', 'eu-central'], 'userRegion': 'eu', 'latency': [20, 20]}, {'userRegions': ['ap-1', 'us-1'], 'userRegion': 'ap', 'latency': [100, 10]}, {'userRegions': ['b', 'a', 'c'], 'userRegion': 'a', 'latency': [4, 4, 4]}, {'userRegions': ['x'], 'userRegion': 'y', 'latency': [0]}, {'userRegions': ['r1', 'r2', 'r3'], 'userRegion': 'r2', 'latency': [8, 6, 9]}, {'userRegions': ['west', 'east'], 'userRegion': 'west', 'latency': [15, 12]}]
print(json.dumps(tests))
