import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def split_array(nums: list[int], m: int) -> int:
    def ok(limit: int) -> bool:
        parts = 1
        s = 0
        for x in nums:
            if x > limit:
                return False
            if s + x > limit:
                parts += 1
                s = x
            else:
                s += x
        return parts <= m

    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
