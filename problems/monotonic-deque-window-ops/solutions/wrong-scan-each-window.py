import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_window_max_scan(nums: list[int], k: int) -> list[int]:
    return [max(nums[i - k + 1 : i + 1]) for i in range(k - 1, len(nums))]
