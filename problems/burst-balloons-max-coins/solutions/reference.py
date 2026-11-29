import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def max_coins(nums: list[int]) -> int:
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for length in range(3, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            best = 0
            for b in range(i + 1, j):
                best = max(best, a[i] * a[b] * a[j] + dp[i][b] + dp[b][j])
            dp[i][j] = best
    return dp[0][n - 1]
