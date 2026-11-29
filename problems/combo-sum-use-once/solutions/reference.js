function combinationSum2(candidates, target) {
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
      if (j > i && candidates[j] === candidates[j - 1]) continue;
      path.push(candidates[j]);
      dfs(j + 1, remain - candidates[j]);
      path.pop();
    }
  }
  dfs(0, target);
  return out.sort();
}
