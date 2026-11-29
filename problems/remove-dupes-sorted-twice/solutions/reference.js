function removeDuplicates(nums) {
  if (!nums.length) return [];
  const out = [nums[0]];
  let streak = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === out[out.length - 1]) {
      streak++;
      if (streak <= 2) out.push(nums[i]);
    } else {
      streak = 1;
      out.push(nums[i]);
    }
  }
  return out;
}
