function longestFreeGap(intervals) {
  if (!intervals.length) return 0;
  const iv = intervals.map((x) => x.slice()).sort((a, b) => a[0] - b[0]);
  const merged = [iv[0]];
  for (let i = 1; i < iv.length; i++) {
    const [a, b] = iv[i];
    if (a <= merged[merged.length - 1][1]) {
      merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], b);
    } else merged.push([a, b]);
  }
  if (merged.length <= 1) return 0;
  let best = 0;
  for (let i = 1; i < merged.length; i++) {
    best = Math.max(best, merged[i][0] - merged[i - 1][1]);
  }
  return best;
}
