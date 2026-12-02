function sigmoid(x) {
  if (x > 30) return 10000;
  if (x < -30) return 0;
  return Math.floor(10000 / (1 + Math.exp(-x)));
}

