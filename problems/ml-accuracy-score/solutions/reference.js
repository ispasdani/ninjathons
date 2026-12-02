function accuracyScore(yTrue, yPred) {
  const n = yTrue.length;
  let c = 0;
  for (let i = 0; i < n; i++) if (yTrue[i] === yPred[i]) c++;
  return Math.floor((10000 * c) / n);
}

