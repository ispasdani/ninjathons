import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def can_jump(nums: list[int]) -> bool:
    for i in range(len(nums) - 1):
        if nums[i] < 1:
            return False
    return True
