function uniquePaths(grid) {
  if (!grid.length || !grid[0].length) return 0;
  const m = grid.length;
  const n = grid[0].length;
  if (grid[0][0] || grid[m - 1][n - 1]) return 0;
  const dp = Array.from({ length: m }, () => Array(n).fill(0));
  dp[0][0] = 1;
  for (let c = 1; c < n; c++) dp[0][c] = grid[0][c] ? 0 : dp[0][c - 1];
  for (let r = 1; r < m; r++) dp[r][0] = grid[r][0] ? 0 : dp[r - 1][0];
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] = grid[r][c] ? 0 : dp[r - 1][c] + dp[r][c - 1];
    }
  }
  return dp[m - 1][n - 1];
}
