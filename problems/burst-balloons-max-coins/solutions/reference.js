function maxCoins(nums) {
  const a = [1, ...nums, 1];
  const n = a.length;
  const dp = Array.from({ length: n }, () => Array(n).fill(0));
  for (let len = 3; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      let best = 0;
      for (let b = i + 1; b < j; b++) {
        best = Math.max(best, a[i] * a[b] * a[j] + dp[i][b] + dp[b][j]);
      }
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
}
