import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def longest_mountain(arr: list[int]) -> int:
    n = len(arr)
    if n < 3:
        return 0
    best = 0
    i = 1
    while i < n:
        while i < n and arr[i] == arr[i - 1]:
            i += 1
        if i >= n:
            break
        up_start = i - 1
        while i < n and arr[i] > arr[i - 1]:
            i += 1
        if i == n or arr[i] == arr[i - 1]:
            continue
        peak = i - 1
        while i < n and arr[i] < arr[i - 1]:
            i += 1
        best = max(best, i - up_start)
    return best
