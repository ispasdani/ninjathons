function tilePossibilities(tiles) {
  const freq = new Map();
  for (const ch of tiles) freq.set(ch, (freq.get(ch) || 0) + 1);
  const letters = [...freq.keys()].sort();
  const seen = new Set();
  function dfs(rem, path) {
    if (path.length) seen.add(path.join(""));
    for (const ch of letters) {
      if ((rem.get(ch) || 0) <= 0) continue;
      rem.set(ch, rem.get(ch) - 1);
      path.push(ch);
      dfs(rem, path);
      path.pop();
      rem.set(ch, rem.get(ch) + 1);
    }
  }
  dfs(new Map(freq), []);
  return seen.size;
}
