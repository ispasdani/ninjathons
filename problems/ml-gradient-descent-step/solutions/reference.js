function gdStep(w, x, y, lrMilli) {
  let pred = 0;
  for (let i = 0; i < w.length; i++) pred += w[i] * x[i];
  const err = pred - y;
  return w.map((wi, i) => wi - Math.floor((lrMilli * err * x[i]) / 1000));
}

