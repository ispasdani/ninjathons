import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_randomized_always_one(ops: list[int], vals: list[int]) -> list[int]:
    present: set[int] = set()
    vi = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            x = vals[vi]
            vi += 1
            if x in present:
                out.append(0)
            else:
                present.add(x)
                out.append(1)
        elif op == 1:
            x = vals[vi]
            vi += 1
            if x in present:
                present.remove(x)
                out.append(1)
            else:
                out.append(0)
        else:
            out.append(1)
    return out
