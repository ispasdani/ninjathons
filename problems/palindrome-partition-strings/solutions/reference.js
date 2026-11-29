function partitionPal(s) {
  const out = [];
  const path = [];
  function pal(lo, hi) {
    while (lo < hi) {
      if (s[lo++] !== s[hi--]) return false;
    }
    return true;
  }
  function dfs(start) {
    if (start === s.length) {
      out.push(path.join("|"));
      return;
    }
    for (let end = start + 1; end <= s.length; end++) {
      if (pal(start, end - 1)) {
        path.push(s.slice(start, end));
        dfs(end);
        path.pop();
      }
    }
  }
  dfs(0);
  return out.sort();
}
