function subsetXORSum(nums) {
  const n = nums.length;
  let total = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    let x = 0;
    for (let i = 0; i < n; i++) if ((mask >> i) & 1) x ^= nums[i];
    total += x;
  }
  return total;
}
