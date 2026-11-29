import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def merge_k_lists(lists: list[list[int]]) -> list[int]:
    heap: list[tuple[int, int, int]] = []
    for i, lst in enumerate(lists):
        if lst:
            heapq.heappush(heap, (lst[0], i, 0))
    out: list[int] = []
    while heap:
        val, li, j = heapq.heappop(heap)
        out.append(val)
        if j + 1 < len(lists[li]):
            heapq.heappush(heap, (lists[li][j + 1], li, j + 1))
    return out
