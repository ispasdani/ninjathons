import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_is_match_regex_prefix(s: str, p: str) -> bool:
    return s.startswith(p.replace(".", "").replace("*", ""))
