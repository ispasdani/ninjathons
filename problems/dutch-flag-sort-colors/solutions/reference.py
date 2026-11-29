import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def sort_colors(nums: list[int]) -> list[int]:
    counts = [0, 0, 0]
    for x in nums:
        counts[x] += 1
    return [0] * counts[0] + [1] * counts[1] + [2] * counts[2]
