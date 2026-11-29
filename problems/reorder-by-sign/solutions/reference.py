import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def reorder_by_sign(nums: list[int]) -> list[int]:
    neg = [x for x in nums if x < 0]
    nonneg = [x for x in nums if x >= 0]
    return neg + nonneg
