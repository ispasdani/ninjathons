function rmseScore(yTrue, yPred) {
  const n = yTrue.length;
  let sq = 0;
  for (let i = 0; i < n; i++) {
    const d = yTrue[i] - yPred[i];
    sq += d * d;
  }
  return Math.floor(1000 * Math.sqrt(sq / n));
}

