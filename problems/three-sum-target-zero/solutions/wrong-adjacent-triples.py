import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def three_sum(nums: list[int]) -> list[str]:
    out: set[str] = set()
    for i in range(len(nums) - 2):
        a, b, c = sorted(nums[i : i + 3])
        if a + b + c == 0:
            out.add(f"{a},{b},{c}")
    return sorted(out)
