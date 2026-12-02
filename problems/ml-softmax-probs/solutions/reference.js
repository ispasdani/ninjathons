function softmax(logits) {
  const mx = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - mx));
  const s = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => Math.floor((10000 * e) / s));
}

