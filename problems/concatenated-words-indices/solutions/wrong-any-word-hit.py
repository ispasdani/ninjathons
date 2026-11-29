import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_find_substring_any(s: str, words: list[str]) -> list[int]:
    return [0] if any(w in s for w in words) else []
