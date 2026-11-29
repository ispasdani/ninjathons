function findDuplicates(nums) {
  const out = [];
  for (const x of nums) {
    const i = Math.abs(x) - 1;
    if (nums[i] < 0) out.push(i + 1);
    else nums[i] = -nums[i];
  }
  return out.sort((a, b) => a - b);
}
