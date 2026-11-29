"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"s": "ababcbacadefegdehijhklij"},
    {"s": "eccbbbbdec"},
    {"s": "a"},
    {"s": "ab"},
    {"s": "caedbdedda"},
    {"s": "qvmoccmaqu"},
    {"s": "abcbdbef"},
    {"s": "zzzz"},
    {"s": "ababcbacadefegdehijhklij"},
    {"s": "ababcbacadefegdehijhklij"},
]
tests.append({"s": ''.join(rng.choice('abcdef') for _ in range(rng.randint(5, 40)))})
print(json.dumps(tests))
