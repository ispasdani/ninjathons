const KEYPAD = {
  2: "abc", 3: "def", 4: "ghi", 5: "jkl", 6: "mno", 7: "pqrs", 8: "tuv", 9: "wxyz",
};
function letterCombinations(digits) {
  if (!digits) return [];
  const pools = [...digits].map((d) => KEYPAD[d]);
  const out = [];
  const path = [];
  function dfs(i) {
    if (i === pools.length) {
      out.push(path.join(""));
      return;
    }
    for (const ch of pools[i]) {
      path.push(ch);
      dfs(i + 1);
      path.pop();
    }
  }
  dfs(0);
  return out.sort();
}
