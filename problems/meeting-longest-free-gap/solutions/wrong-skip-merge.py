import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def longest_free_gap(intervals: list[list[int]]) -> int:
    if len(intervals) < 2:
        return 0
    iv = sorted(intervals)
    return max(iv[i][0] - iv[i - 1][1] for i in range(1, len(iv)))
