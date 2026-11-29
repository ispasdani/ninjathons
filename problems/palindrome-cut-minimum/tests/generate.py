"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"s": "aab"},
    {"s": "a"},
    {"s": "aba"},
    {"s": "abacaba"},
    {"s": "abcba"},
    {"s": "aaaa"},
    {"s": "abcd"},
    {"s": "abbab"},
    {"s": "racecar"},
    {"s": "".join(rng.choice("abacd") for _ in range(rng.randint(5, 12)))},
]
print(json.dumps(tests))
