function reorderBySign(nums) {
  const neg = nums.filter((x) => x < 0);
  const nonneg = nums.filter((x) => x >= 0);
  return [...neg, ...nonneg];
}
