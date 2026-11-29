"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'host': 'cdn.example', 'path': '/asset.js', 'queryKeys': ['b', 'a'], 'queryVals': ['2', '1']}, {'host': 'h', 'path': '/p', 'queryKeys': [], 'queryVals': []}, {'host': 'a.com', 'path': '/', 'queryKeys': ['z'], 'queryVals': ['9']}, {'host': 'x', 'path': '/y', 'queryKeys': ['m', 'a'], 'queryVals': ['3', '1']}, {'host': 'cdn', 'path': '/v1', 'queryKeys': ['k', 'k'], 'queryVals': ['1', '2']}, {'host': 'edge', 'path': '/img.png', 'queryKeys': ['w', 'h'], 'queryVals': ['100', '50']}, {'host': 's', 'path': '/t', 'queryKeys': ['q'], 'queryVals': ['']}, {'host': 'host', 'path': '', 'queryKeys': ['a'], 'queryVals': ['b']}, {'host': 'cdn', 'path': '/a', 'queryKeys': ['b', 'c', 'a'], 'queryVals': ['2', '3', '1']}, {'host': 'z', 'path': '/z', 'queryKeys': ['y'], 'queryVals': ['x']}, {'host': 'api', 'path': '/v2', 'queryKeys': ['sort', 'page'], 'queryVals': ['asc', '3']}]
print(json.dumps(tests))
