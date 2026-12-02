function crossEntropy(probsMilli, classIndex) {
  const p = Math.max(probsMilli[classIndex], 1);
  return -Math.floor(1000 * Math.log(p / 10000));
}

