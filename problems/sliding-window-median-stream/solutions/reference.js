function medianSlidingWindow(nums, k) {
  const out = [];
  for (let i = k - 1; i < nums.length; i++) {
    const w = nums.slice(i - k + 1, i + 1).sort((a, b) => a - b);
    out.push(w[(k - 1) >> 1]);
  }
  return out;
}
