function canSubsetSum(nums, target) {
  let dp = new Set([0]);
  for (const x of nums) {
    const nxt = new Set(dp);
    for (const s of dp) nxt.add(s + x);
    dp = nxt;
  }
  return dp.has(target);
}
