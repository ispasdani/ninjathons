import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def three_sum(nums: list[int]) -> list[str]:
    nums = sorted(nums)
    out: list[str] = []
    n = len(nums)
    for i in range(n):
        if i and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, n - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                out.append(f"{nums[i]},{nums[lo]},{nums[hi]}")
                while lo < hi and nums[lo] == nums[lo + 1]:
                    lo += 1
                while lo < hi and nums[hi] == nums[hi - 1]:
                    hi -= 1
                lo += 1
                hi -= 1
    return sorted(out)
