import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def shortest_bridge(grid: list[list[int]]) -> int:
    n = len(grid)
    dirs = ((0, 1), (0, -1), (1, 0), (-1, 0))

    def neigh(r: int, c: int):
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n:
                yield nr, nc

    # find first land
    start = None
    for r in range(n):
        for c in range(n):
            if grid[r][c]:
                start = (r, c)
                break
        if start:
            break
    assert start
    island: set[tuple[int, int]] = set()
    dq: deque[tuple[int, int]] = deque([start])
    island.add(start)
    while dq:
        r, c = dq.popleft()
        for nr, nc in neigh(r, c):
            if grid[nr][nc] and (nr, nc) not in island:
                island.add((nr, nc))
                dq.append((nr, nc))
    q: deque[tuple[int, int, int]] = deque()
    seen = set(island)
    for r, c in island:
        for nr, nc in neigh(r, c):
            if not grid[nr][nc] and (nr, nc) not in seen:
                seen.add((nr, nc))
                q.append((nr, nc, 1))
    while q:
        r, c, d = q.popleft()
        for nr, nc in neigh(r, c):
            if (nr, nc) in seen:
                continue
            if grid[nr][nc]:
                return d
            seen.add((nr, nc))
            q.append((nr, nc, d + 1))
    return 0
