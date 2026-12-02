function linearPredict(w, bias, x) {
  let dot = bias;
  for (let i = 0; i < w.length; i++) dot += w[i] * x[i];
  return dot;
}

