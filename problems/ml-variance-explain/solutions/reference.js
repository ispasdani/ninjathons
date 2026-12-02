function populationVariance(xs) {
  const n = xs.length;
  if (n === 0) return 0;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  return Math.floor(xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n);
}

