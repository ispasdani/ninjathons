import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def word_break(s: str, wordDict: list[str]) -> list[str]:
    words = set(wordDict)
    n = len(s)
    by_end: list[list[str]] = [[] for _ in range(n + 1)]
    by_end[0] = [""]
    for i in range(1, n + 1):
        for j in range(i):
            w = s[j:i]
            if w in words:
                for pref in by_end[j]:
                    sent = (pref + " " + w).strip()
                    by_end[i].append(sent)
    return sorted(by_end[n])
