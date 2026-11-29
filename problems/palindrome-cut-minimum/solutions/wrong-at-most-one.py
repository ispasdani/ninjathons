import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_min_cut_one(s: str) -> int:
    return 0 if s == s[::-1] else 1
