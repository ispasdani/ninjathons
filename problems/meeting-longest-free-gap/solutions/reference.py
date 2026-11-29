import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def longest_free_gap(intervals: list[list[int]]) -> int:
    if not intervals:
        return 0
    iv = sorted(intervals)
    merged = [iv[0][:]]
    for a, b in iv[1:]:
        if a <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], b)
        else:
            merged.append([a, b])
    if len(merged) <= 1:
        return 0
    return max(merged[i][0] - merged[i - 1][1] for i in range(1, len(merged)))
