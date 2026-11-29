import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def reorder_by_sign(nums: list[int]) -> list[int]:
    return sorted(nums, key=abs)
