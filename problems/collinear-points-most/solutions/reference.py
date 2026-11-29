import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def max_points(points: list[list[int]]) -> int:
    n = len(points)
    if n <= 2:
        return n
    best = 0
    for i in range(n):
        slopes: dict[tuple[int, int], int] = defaultdict(int)
        same = 1
        for j in range(n):
            if i == j:
                continue
            dx = points[j][0] - points[i][0]
            dy = points[j][1] - points[i][1]
            if dx == 0 and dy == 0:
                same += 1
                continue
            g = math.gcd(dx, dy)
            dx //= g
            dy //= g
            if dx < 0 or (dx == 0 and dy < 0):
                dx, dy = -dx, -dy
            slopes[(dx, dy)] += 1
        for cnt in slopes.values():
            best = max(best, cnt + same)
        best = max(best, same)
    return best
