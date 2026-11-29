import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_trap_rain_water_1d(heightMap: list[list[int]]) -> int:
    row = heightMap[0]
    if not row:
        return 0
    stack: list[int] = []
    water = 0
    for i, h in enumerate(row):
        while stack and row[stack[-1]] < h:
            mid = stack.pop()
            if not stack:
                break
            w = i - stack[-1] - 1
            water += w * (min(row[stack[-1]], h) - row[mid])
        stack.append(i)
    return water
