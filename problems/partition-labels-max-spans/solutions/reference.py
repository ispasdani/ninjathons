import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def partition_labels(s: str) -> list[int]:
    last = {c: i for i, c in enumerate(s)}
    parts: list[int] = []
    start = 0
    end = 0
    for i, c in enumerate(s):
        end = max(end, last[c])
        if i == end:
            parts.append(i - start + 1)
            start = i + 1
    return parts
