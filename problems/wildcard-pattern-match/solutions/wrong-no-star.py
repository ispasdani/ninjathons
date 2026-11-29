import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_is_match_question_only(s: str, p: str) -> bool:
    if len(s) != len(p):
        return False
    return all(pc == "?" or pc == sc for sc, pc in zip(s, p))
