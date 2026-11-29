"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"s": "aa", "p": "a"},
    {"s": "aa", "p": "a*"},
    {"s": "ab", "p": ".*"},
    {"s": "aab", "p": "c*a*b"},
    {"s": "mississippi", "p": "mis*is*p*."},
    {"s": "abc", "p": "a.c"},
    {"s": "abcd", "p": "d*"},
    {"s": "aaa", "p": "a*a"},
    {"s": "bbbba", "p": "bbbb*a"},
    {"s": "a", "p": "ab*"},
]
print(json.dumps(tests))
