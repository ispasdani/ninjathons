function cherryPickup(grid) {
  const n = grid.length;
  const NEG = -1e9;
  const dp = Array.from({ length: 2 * n }, () => Array.from({ length: n }, () => Array(n).fill(NEG)));
  dp[0][0][0] = grid[0][0];
  for (let k = 1; k < 2 * n - 1; k++) {
    for (let r1 = 0; r1 < n; r1++) {
      for (let r2 = 0; r2 < n; r2++) {
        const c1 = k - r1, c2 = k - r2;
        if (c1 < 0 || c1 >= n || c2 < 0 || c2 >= n) continue;
        if (grid[r1][c1] === -1 || grid[r2][c2] === -1) { dp[k][r1][r2] = NEG; continue; }
        let gain = grid[r1][c1];
        if (r1 !== r2) gain += grid[r2][c2];
        let best = NEG;
        for (const dr1 of [0, -1]) for (const dr2 of [0, -1]) {
          const pr1 = r1 + dr1, pr2 = r2 + dr2;
          if (pr1 >= 0 && pr2 >= 0) best = Math.max(best, dp[k - 1][pr1][pr2]);
        }
        dp[k][r1][r2] = best < NEG / 2 ? NEG : best + gain;
      }
    }
  }
  return Math.max(dp[2 * n - 2][n - 1][n - 1], 0);
}
