function movingAverage(xs, window) {
  const out = [];
  for (let i = 0; i < xs.length; i++) {
    const lo = Math.max(0, i - window + 1);
    let s = 0;
    for (let j = lo; j <= i; j++) s += xs[j];
    out.push(Math.floor(s / (i - lo + 1)));
  }
  return out;
}

