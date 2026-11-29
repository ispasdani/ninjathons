import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_word_break_first(s: str, wordDict: list[str]) -> list[str]:
    words = set(wordDict)
    if s in words:
        return [s]
    return []
