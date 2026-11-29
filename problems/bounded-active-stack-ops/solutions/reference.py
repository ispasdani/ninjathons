import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def bounded_stack(k: int, ops: list[int], vals: list[int]) -> list[int]:
    stack: list[int] = []
    vi = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            if len(stack) < k:
                stack.append(vals[vi])
            vi += 1
        else:
            out.append(stack.pop())
    return out
