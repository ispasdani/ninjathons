function minCost(n, cuts) {
  const c = Array.from(new Set([0, n, ...cuts])).sort((a, b) => a - b);
  const m = c.length;
  const dp = Array.from({ length: m }, () => Array(m).fill(0));
  for (let len = 3; len <= m; len++) {
    for (let i = 0; i <= m - len; i++) {
      const j = i + len - 1;
      let best = 1e18;
      for (let b = i + 1; b < j; b++) best = Math.min(best, c[j] - c[i] + dp[i][b] + dp[b][j]);
      dp[i][j] = best;
    }
  }
  return dp[0][m - 1];
}
