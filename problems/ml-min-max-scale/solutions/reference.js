function minMaxScale(xs) {
  const lo = Math.min(...xs);
  const hi = Math.max(...xs);
  if (lo === hi) return new Array(xs.length).fill(0);
  const span = hi - lo;
  return xs.map((x) => Math.floor((10000 * (x - lo)) / span));
}

