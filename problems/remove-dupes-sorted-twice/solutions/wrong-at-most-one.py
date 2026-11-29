import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def remove_duplicates(nums: list[int]) -> list[int]:
    if not nums:
        return []
    out = [nums[0]]
    for x in nums[1:]:
        if x != out[-1]:
            out.append(x)
    return out
