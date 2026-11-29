import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_max_points_axis_only(points: list[list[int]]) -> int:
    by_x: dict[int, int] = defaultdict(int)
    for x, _ in points:
        by_x[x] += 1
    return max(by_x.values(), default=0)
