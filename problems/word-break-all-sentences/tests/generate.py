"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"s": "catsanddog", "wordDict": ["cat", "cats", "and", "sand", "dog"]},
    {"s": "pineapplepenapple", "wordDict": ["apple", "pen", "applepen", "pine", "pineapple"]},
    {"s": "a", "wordDict": ["a"]},
    {"s": "ab", "wordDict": ["a", "b", "ab"]},
    {"s": "leet", "wordDict": ["lee", "t", "leet"]},
    {"s": "abcd", "wordDict": ["a", "abc", "b", "cd"]},
    {"s": "catsand", "wordDict": ["cat", "sand", "cats", "and"]},
    {"s": "abcdef", "wordDict": ["a", "ab", "abc", "bcd", "ef"]},
    {"s": "apple", "wordDict": ["app", "le", "apple", "p"]},
    {"s": "aaaa", "wordDict": ["a", "aa"]},
]
print(json.dumps(tests))
