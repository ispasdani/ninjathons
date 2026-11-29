function jobScheduling(startTime, endTime, profit) {
  const jobs = startTime.map((s, i) => [endTime[i], s, profit[i]]).sort((a, b) => a[0] - b[0]);
  const ends = jobs.map((j) => j[0]);
  const dp = [0];
  for (const [e, s, p] of jobs) {
    let lo = 0, hi = ends.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] <= s) lo = mid + 1;
      else hi = mid;
    }
    const i = lo - 1;
    const take = (i < 0 ? 0 : dp[i + 1]) + p;
    dp.push(Math.max(dp[dp.length - 1], take));
  }
  return dp[dp.length - 1];
}
