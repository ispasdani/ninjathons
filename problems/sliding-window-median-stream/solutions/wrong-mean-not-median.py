import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_median_sliding_window_mean(nums: list[int], k: int) -> list[int]:
    return [sum(nums[i - k + 1 : i + 1]) // k for i in range(k - 1, len(nums))]
