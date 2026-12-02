function standardize(xs) {
  const n = xs.length;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  let v = 0;
  for (const x of xs) v += (x - mean) ** 2;
  const std = Math.sqrt(v / n);
  if (std === 0) return new Array(n).fill(0);
  return xs.map((x) => Math.floor((1000 * (x - mean)) / std));
}

