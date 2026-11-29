import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def interval_intersection(firstList: list[list[int]], secondList: list[list[int]]) -> list[str]:
    i = j = 0
    out: list[str] = []
    while i < len(firstList) and j < len(secondList):
        a, b = firstList[i]
        c, d = secondList[j]
        lo = max(a, c)
        hi = min(b, d)
        if lo <= hi:
            out.append(f"{lo},{hi}")
        if b < d:
            i += 1
        else:
            j += 1
    return out
