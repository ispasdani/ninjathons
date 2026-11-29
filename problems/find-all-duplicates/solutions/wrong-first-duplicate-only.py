import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def find_duplicates(nums: list[int]) -> list[int]:
    seen: set[int] = set()
    for x in nums:
        if x in seen:
            return [x]
        seen.add(x)
    return []
