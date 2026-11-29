import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def can_jump(nums: list[int]) -> bool:
    reach = 0
    for i, step in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + step)
    return reach >= len(nums) - 1
