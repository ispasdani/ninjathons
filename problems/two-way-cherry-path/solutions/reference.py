import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def cherry_pickup(grid: list[list[int]]) -> int:
    n = len(grid)
    neg = -10**9
    dp = [[[neg] * n for _ in range(n)] for _ in range(2 * n)]
    dp[0][0][0] = grid[0][0]
    for k in range(1, 2 * n - 1):
        for r1 in range(n):
            for r2 in range(n):
                c1, c2 = k - r1, k - r2
                if c1 < 0 or c1 >= n or c2 < 0 or c2 >= n:
                    continue
                if grid[r1][c1] == -1 or grid[r2][c2] == -1:
                    dp[k][r1][r2] = neg
                    continue
                gain = grid[r1][c1]
                if r1 != r2:
                    gain += grid[r2][c2]
                best = neg
                for dr1 in (0, -1):
                    for dr2 in (0, -1):
                        pr1, pr2 = r1 + dr1, r2 + dr2
                        if pr1 >= 0 and pr2 >= 0:
                            best = max(best, dp[k - 1][pr1][pr2])
                dp[k][r1][r2] = best + gain if best > neg // 2 else neg
    return max(dp[2 * n - 2][n - 1][n - 1], 0)
