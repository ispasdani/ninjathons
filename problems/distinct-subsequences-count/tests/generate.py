"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"s": "rabbbit", "t": "rabbit"},
    {"s": "babgbag", "t": "bag"},
    {"s": "a", "t": "a"},
    {"s": "a", "t": "b"},
    {"s": "aa", "t": "a"},
    {"s": "abc", "t": "abc"},
    {"s": "ddd", "t": "dd"},
    {"s": "abcde", "t": "ace"},
    {"s": "aaaaa", "t": "aa"},
    {"s": "ababbabc", "t": "abb"},
]
print(json.dumps(tests))
