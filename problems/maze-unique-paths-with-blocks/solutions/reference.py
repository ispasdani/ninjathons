def unique_paths(grid: list[list[int]]) -> int:
    if not grid or not grid[0]:
        return 0
    m, n = len(grid), len(grid[0])
    if grid[0][0] or grid[m - 1][n - 1]:
        return 0
    dp = [[0] * n for _ in range(m)]
    dp[0][0] = 1
    for c in range(1, n):
        dp[0][c] = dp[0][c - 1] if not grid[0][c] else 0
    for r in range(1, m):
        dp[r][0] = dp[r - 1][0] if not grid[r][0] else 0
    for r in range(1, m):
        for c in range(1, n):
            if grid[r][c]:
                dp[r][c] = 0
            else:
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[m - 1][n - 1]
