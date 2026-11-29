import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_min_cost_each_cut(n: int, cuts: list[int]) -> int:
    return len(cuts) * n
