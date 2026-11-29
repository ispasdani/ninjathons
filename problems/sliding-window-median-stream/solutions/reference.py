import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def median_sliding_window(nums: list[int], k: int) -> list[int]:
    out: list[int] = []
    for i in range(k - 1, len(nums)):
        w = sorted(nums[i - k + 1 : i + 1])
        out.append(w[(k - 1) // 2])
    return out
