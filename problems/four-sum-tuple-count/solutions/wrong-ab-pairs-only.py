import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def four_sum_count(a: list[int], b: list[int], c: list[int], d: list[int]) -> int:
    return sum(1 for x in a for y in b if x + y == 0)
