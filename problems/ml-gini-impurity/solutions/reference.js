function giniImpurity(counts) {
  const total = counts.reduce((a, b) => a + b, 0);
  if (total === 0) return 0;
  let s = 0;
  for (const c of counts) s += (c / total) ** 2;
  return Math.floor(10000 * (1 - s));
}

