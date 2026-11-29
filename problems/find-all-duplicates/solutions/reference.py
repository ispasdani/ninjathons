import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def find_duplicates(nums: list[int]) -> list[int]:
    dupes: list[int] = []
    for x in nums:
        i = abs(x) - 1
        if nums[i] < 0:
            dupes.append(i + 1)
        else:
            nums[i] = -nums[i]
    return sorted(dupes)
