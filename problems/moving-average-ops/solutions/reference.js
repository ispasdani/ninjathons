function movingAverage(size, values) {
  const window = [];
  const out = [];
  for (const v of values) {
    window.push(v);
    if (window.length > size) window.shift();
    const s = window.reduce((a, b) => a + b, 0);
    out.push(Math.trunc(s / window.length));
  }
  return out;
}
