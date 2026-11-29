function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const out = [];
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    if (i && nums[i] === nums[i - 1]) continue;
    let lo = i + 1, hi = n - 1;
    while (lo < hi) {
      const s = nums[i] + nums[lo] + nums[hi];
      if (s < 0) lo++;
      else if (s > 0) hi--;
      else {
        out.push(`${nums[i]},${nums[lo]},${nums[hi]}`);
        while (lo < hi && nums[lo] === nums[lo + 1]) lo++;
        while (lo < hi && nums[hi] === nums[hi - 1]) hi--;
        lo++; hi--;
      }
    }
  }
  return out.sort();
}
