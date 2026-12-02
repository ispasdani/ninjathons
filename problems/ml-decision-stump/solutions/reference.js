function stumpAccuracy(xs, ys, threshold) {
  let c = 0;
  for (let i = 0; i < xs.length; i++) {
    const p = xs[i] >= threshold ? 1 : 0;
    if (p === ys[i]) c++;
  }
  return Math.floor((10000 * c) / xs.length);
}

