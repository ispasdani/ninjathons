function r2Score(yTrue, yPred) {
  const n = yTrue.length;
  const mean = yTrue.reduce((a, b) => a + b, 0) / n;
  let ssTot = 0, ssRes = 0;
  for (let i = 0; i < n; i++) {
    const d = yTrue[i] - mean;
    ssTot += d * d;
    const e = yTrue[i] - yPred[i];
    ssRes += e * e;
  }
  if (ssTot === 0) return 0;
  return Math.floor(10000 * (1 - ssRes / ssTot));
}

