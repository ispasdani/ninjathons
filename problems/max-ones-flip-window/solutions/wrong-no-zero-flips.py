import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def longest_ones(nums: list[int], k: int) -> int:
    best = run = 0
    for x in nums:
        if x == 1:
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best
