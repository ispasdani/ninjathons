import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_count_smaller_linear(nums: list[int]) -> list[int]:
    return [sum(1 for y in nums[j + 1 :] if y < x) for j, x in enumerate(nums)]
