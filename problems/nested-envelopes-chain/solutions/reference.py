import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def max_envelopes(envelopes: list[list[int]]) -> int:
    env = sorted(envelopes, key=lambda x: (x[0], -x[1]))
    tails: list[int] = []
    for _, h in env:
        i = bisect.bisect_left(tails, h)
        if i == len(tails):
            tails.append(h)
        else:
            tails[i] = h
    return len(tails)
