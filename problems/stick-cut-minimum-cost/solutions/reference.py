import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def min_cost(n: int, cuts: list[int]) -> int:
    c = sorted(set([0, n] + cuts))
    m = len(c)
    dp = [[0] * m for _ in range(m)]
    for length in range(3, m + 1):
        for i in range(m - length + 1):
            j = i + length - 1
            best = 10**18
            for b in range(i + 1, j):
                best = min(best, c[j] - c[i] + dp[i][b] + dp[b][j])
            dp[i][j] = best
    return dp[0][m - 1]
