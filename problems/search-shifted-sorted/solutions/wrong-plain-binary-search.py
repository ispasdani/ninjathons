import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if target < nums[mid]:
            hi = mid - 1
        else:
            lo = mid + 1
    return -1
