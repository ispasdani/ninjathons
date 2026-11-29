import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_cherry_pickup_one_path(grid: list[list[int]]) -> int:
    n = len(grid)
    r = c = 0
    total = 0
    while r < n - 1 or c < n - 1:
        total += grid[r][c]
        if c + 1 < n and grid[r][c + 1] > (grid[r + 1][c] if r + 1 < n else -10**9):
            c += 1
        else:
            r += 1
    total += grid[n - 1][n - 1]
    return total
