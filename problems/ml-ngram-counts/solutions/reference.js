function ngramCounts(tokens, n) {
  if (n <= 0 || tokens.length < n) return [];
  const counts = new Map();
  for (let i = 0; i <= tokens.length - n; i++) {
    const g = tokens.slice(i, i + n).join(" ");
    counts.set(g, (counts.get(g) || 0) + 1);
  }
  return [...counts.keys()].sort().map((g) => `${g}:${counts.get(g)}`);
}

