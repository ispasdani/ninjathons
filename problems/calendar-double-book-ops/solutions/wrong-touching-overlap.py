import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_calendar_closed_interval(starts: list[int], ends: list[int]) -> list[bool]:
    booked: list[tuple[int, int]] = []
    out: list[bool] = []
    for s, e in zip(starts, ends):
        ok = all(e < bs or be < s for bs, be in booked)
        if ok:
            booked.append((s, e))
        out.append(ok)
    return out
