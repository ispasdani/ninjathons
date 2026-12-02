function confusionMatrix(yTrue, yPred, nClasses) {
  const mat = new Array(nClasses * nClasses).fill(0);
  for (let i = 0; i < yTrue.length; i++) {
    mat[yTrue[i] * nClasses + yPred[i]]++;
  }
  return mat;
}

