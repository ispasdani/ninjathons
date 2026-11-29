function combinationSum(candidates, target) {
  candidates = [...candidates].sort((a, b) => a - b);
  const out = [];
  const path = [];
  function dfs(i, remain) {
    if (remain === 0) {
      out.push(path.join(","));
      return;
    }
    if (remain < 0) return;
    for (let j = i; j < candidates.length; j++) {
      path.push(candidates[j]);
      dfs(j, remain - candidates[j]);
      path.pop();
    }
  }
  dfs(0, target);
  return out.sort();
}
