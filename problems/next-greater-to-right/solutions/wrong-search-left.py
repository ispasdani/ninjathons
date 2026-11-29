import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def next_greater(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [-1] * n
    for i in range(n):
        for j in range(i - 1, -1, -1):
            if nums[j] > nums[i]:
                res[i] = nums[j]
                break
    return res
