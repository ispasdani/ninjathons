function rangeCounts(values, queries) {
  const sorted = [...values].sort((a, b) => a - b);
  const lower = (x) => { let lo = 0, hi = sorted.length; while (lo < hi) { const m = (lo + hi) >> 1; if (sorted[m] < x) lo = m + 1; else hi = m; } return lo; };
  const upper = (x) => { let lo = 0, hi = sorted.length; while (lo < hi) { const m = (lo + hi) >> 1; if (sorted[m] <= x) lo = m + 1; else hi = m; } return lo; };
  return queries.map(([a, b]) => (a > b ? 0 : upper(b) - lower(a)));
}
