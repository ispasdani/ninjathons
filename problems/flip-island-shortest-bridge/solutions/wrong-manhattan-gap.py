import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_shortest_bridge_manhattan(grid: list[list[int]]) -> int:
    lands = [(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v]
    if len(lands) < 2:
        return 0
    (r1, c1), (r2, c2) = lands[0], lands[-1]
    return abs(r1 - r2) + abs(c1 - c2)
