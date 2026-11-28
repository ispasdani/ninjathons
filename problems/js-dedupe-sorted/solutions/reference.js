function dedupeSorted(nums) {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (k < 2 || nums[i] !== nums[k - 2]) nums[k++] = nums[i];
  }
  return nums.slice(0, k);
}
