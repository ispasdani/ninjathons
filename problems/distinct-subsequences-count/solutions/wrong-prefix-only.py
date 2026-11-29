import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_num_distinct_prefix(s: str, t: str) -> int:
    return 1 if s.startswith(t) else 0
