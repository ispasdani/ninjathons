function groupTotals(rows, minCount) {
  const groups = new Map();
  for (const [g, v] of rows) {
    const s = groups.get(g) ?? { count: 0, sum: 0, min: Infinity, max: -Infinity };
    s.count++; s.sum += v; s.min = Math.min(s.min, v); s.max = Math.max(s.max, v);
    groups.set(g, s);
  }
  return [...groups.entries()]
    .filter(([, s]) => s.count >= minCount)
    .sort((a, b) => a[0] - b[0])
    .map(([g, s]) => [g, s.count, s.sum, s.min, s.max]);
}
