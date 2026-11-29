function weightedRr(weights, requestCount) {
  const n = weights.length;
  if (!n) return [];
  const cur = Array(n).fill(0);
  const total = weights.reduce((a, b) => a + b, 0);
  const out = [];
  for (let r = 0; r < requestCount; r++) {
    for (let i = 0; i < n; i++) cur[i] += weights[i];
    let best = 0;
    for (let i = 1; i < n; i++) if (cur[i] > cur[best]) best = i;
    cur[best] -= total;
    out.push(best);
  }
  return out;
}
