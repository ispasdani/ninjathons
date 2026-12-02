function batchNorm(xs, epsMilli) {
  const n = xs.length;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  let v = 0;
  for (const x of xs) v += (x - mean) ** 2;
  v /= n;
  const denom = Math.sqrt(v + epsMilli / 1000);
  if (denom === 0) return new Array(n).fill(0);
  return xs.map((x) => Math.floor((1000 * (x - mean)) / denom));
}

