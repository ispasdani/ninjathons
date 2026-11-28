function rangeCounts(values, queries) {
  return queries.map(([a, b]) => { let c = 0; for (const v of values) if (v >= a && v <= b) c++; return c; });
}
