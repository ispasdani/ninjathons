import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def count_smaller(nums: list[int]) -> list[int]:
    arr = sorted(set(nums))
    rank = {v: i for i, v in enumerate(arr)}
    bit = [0] * (len(arr) + 2)

    def add(i: int) -> None:
        i += 1
        while i < len(bit):
            bit[i] += 1
            i += i & -i

    def sum_(i: int) -> int:
        i += 1
        s = 0
        while i:
            s += bit[i]
            i -= i & -i
        return s

    out: list[int] = []
    for x in nums:
        r = rank[x]
        out.append(sum_(r - 1))
        add(r)
    return out
