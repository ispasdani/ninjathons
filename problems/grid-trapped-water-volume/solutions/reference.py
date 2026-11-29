import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def trap_rain_water(heightMap: list[list[int]]) -> int:
    if not heightMap or not heightMap[0]:
        return 0
    m, n = len(heightMap), len(heightMap[0])
    vis = [[False] * n for _ in range(m)]
    heap: list[tuple[int, int, int]] = []
    for i in range(m):
        for j in (0, n - 1):
            heapq.heappush(heap, (heightMap[i][j], i, j))
            vis[i][j] = True
    for j in range(n):
        for i in (0, m - 1):
            if not vis[i][j]:
                heapq.heappush(heap, (heightMap[i][j], i, j))
                vis[i][j] = True
    water = 0
    dirs = ((0, 1), (0, -1), (1, 0), (-1, 0))
    while heap:
        h, r, c = heapq.heappop(heap)
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and not vis[nr][nc]:
                vis[nr][nc] = True
                water += max(0, h - heightMap[nr][nc])
                heapq.heappush(heap, (max(h, heightMap[nr][nc]), nr, nc))
    return water
