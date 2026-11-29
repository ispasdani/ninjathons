import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_max_coins_greedy(nums: list[int]) -> int:
    return sum(max(nums), 0) * min(nums) if nums else 0
