function fourSumCount(a, b, c, d) {
  const m = new Map();
  for (const x of a) for (const y of b) {
    const s = x + y;
    m.set(s, (m.get(s) || 0) + 1);
  }
  let count = 0;
  for (const x of c) for (const y of d) count += m.get(-(x + y)) || 0;
  return count;
}
