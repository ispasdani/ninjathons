import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_split_array_avg(nums: list[int], m: int) -> int:
    return (sum(nums) + m - 1) // m
