import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def job_scheduling(startTime: list[int], endTime: list[int], profit: list[int]) -> int:
    jobs = sorted(zip(endTime, startTime, profit))
    ends = [j[0] for j in jobs]
    dp = [0]
    for e, s, p in jobs:
        i = bisect.bisect_right(ends, s) - 1
        if i < 0:
            take = p
        else:
            take = dp[i + 1] + p
        dp.append(max(dp[-1], take))
    return dp[-1]
