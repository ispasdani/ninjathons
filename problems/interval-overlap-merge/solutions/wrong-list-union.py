import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def interval_intersection(firstList: list[list[int]], secondList: list[list[int]]) -> list[str]:
    merged = firstList + secondList
    merged.sort()
    return [f"{a},{b}" for a, b in merged]
