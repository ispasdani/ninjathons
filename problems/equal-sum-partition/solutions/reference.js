function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2) return false;
  const half = total / 2;
  let dp = new Set([0]);
  for (const x of nums) {
    const nxt = new Set(dp);
    for (const s of dp) if (s + x <= half) nxt.add(s + x);
    dp = nxt;
  }
  return dp.has(half);
}
