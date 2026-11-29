function uniqueSubsets(nums) {
  nums = [...nums].sort((a, b) => a - b);
  const out = [];
  const path = [];
  function dfs(start) {
    out.push(path.map(String).join(","));
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  }
  dfs(0);
  return out.sort();
}
