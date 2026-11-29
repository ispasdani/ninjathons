"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"s": "aa", "p": "a"},
    {"s": "aa", "p": "*"},
    {"s": "cb", "p": "?a"},
    {"s": "adceb", "p": "*a*b"},
    {"s": "acdcb", "p": "a*c?b"},
    {"s": "", "p": "*"},
    {"s": "a", "p": "a"},
    {"s": "abc", "p": "a*c"},
    {"s": "mississippi", "p": "m*i*p*i*"},
    {"s": "abcabc", "p": "a*c"},
]
print(json.dumps(tests))
