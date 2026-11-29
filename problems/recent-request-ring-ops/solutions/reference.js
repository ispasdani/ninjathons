function recentCounter(times) {
  const q = [];
  const out = [];
  for (const t of times) {
    q.push(t);
    while (q[0] < t - 3000) q.shift();
    out.push(q.length);
  }
  return out;
}
