import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def four_sum_count(a: list[int], b: list[int], c: list[int], d: list[int]) -> int:
    from collections import Counter

    ab = Counter(x + y for x in a for y in b)
    return sum(ab[-(x + y)] for x in c for y in d)
