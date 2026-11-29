import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def longest_mountain(arr: list[int]) -> int:
    best = 1
    run = 1
    for i in range(1, len(arr)):
        if arr[i] > arr[i - 1]:
            run += 1
            best = max(best, run)
        else:
            run = 1
    return best
