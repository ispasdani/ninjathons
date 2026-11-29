"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"s": "barfoothefoobarman", "words": ["foo", "bar"]},
    {"s": "wordgoodgoodgoodbestword", "words": ["word", "good", "best", "word"]},
    {"s": "lingmindraboofooowingdingbarrwingmonkeypoundcake", "words": ["fooo", "barr", "wing", "ding", "wing"]},
    {"s": "aaa", "words": ["a", "a"]},
    {"s": "abababab", "words": ["ab", "ab", "ab"]},
    {"s": "abcdef", "words": ["abc", "def"]},
    {"s": "abcdabcd", "words": ["ab", "cd", "ab"]},
    {"s": "zzzzzz", "words": ["zz", "zz"]},
    {"s": "abcabcabc", "words": ["abc", "abc", "abc"]},
    {"s": "themorningafter", "words": ["the", "morning", "after"]},
]
print(json.dumps(tests))
