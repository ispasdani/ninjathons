function splitArray(nums, m) {
  const ok = (limit) => {
    let parts = 1, s = 0;
    for (const x of nums) {
      if (x > limit) return false;
      if (s + x > limit) {
        parts++;
        s = x;
      } else s += x;
    }
    return parts <= m;
  };
  let lo = Math.max(...nums), hi = nums.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
