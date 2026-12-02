function entropyBits(counts) {
  const total = counts.reduce((a, b) => a + b, 0);
  if (total === 0) return 0;
  let h = 0;
  for (const c of counts) if (c > 0) {
    const p = c / total;
    h -= p * Math.log2(p);
  }
  return Math.floor(1000 * h);
}

