import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_merge_k_concat(lists: list[list[int]]) -> list[int]:
    out: list[int] = []
    for lst in lists:
        out.extend(lst)
    return out
