import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def num_subarray_product_less_than_k(nums: list[int], k: int) -> int:
    return sum(1 for x in nums if x < k)
