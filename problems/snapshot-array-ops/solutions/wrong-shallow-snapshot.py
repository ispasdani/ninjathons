import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_snapshot_no_copy(length: int, ops: list[int], index: list[int], value: list[int]) -> list[int]:
    arr = [0] * length
    snaps: list[list[int]] = []
    snap_count = 0
    ii = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            arr[index[ii]] = value[ii]
            ii += 1
        elif op == 1:
            snaps.append(arr)
            out.append(snap_count)
            snap_count += 1
        else:
            out.append(snaps[value[ii]][index[ii]])
            ii += 1
    return out
