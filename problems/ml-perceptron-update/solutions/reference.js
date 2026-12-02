function perceptronUpdate(w, bias, x, y, lr) {
  let dot = bias;
  for (let i = 0; i < w.length; i++) dot += w[i] * x[i];
  if (y * dot <= 0) {
    w = w.map((wi, i) => wi + lr * y * x[i]);
    bias += lr * y;
  }
  return w.concat(bias);
}

