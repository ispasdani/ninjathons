function mseMae(yTrue, yPred) {
  const n = yTrue.length;
  let sq = 0, ab = 0;
  for (let i = 0; i < n; i++) {
    const d = yTrue[i] - yPred[i];
    sq += d * d;
    ab += Math.abs(d);
  }
  return [Math.floor((1000 * sq) / n), Math.floor((1000 * ab) / n)];
}

