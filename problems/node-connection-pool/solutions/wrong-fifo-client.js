function runPool(max, queries) {
  const freeAt = [];
  const out = [];
  const waiting = [];
  const qs = queries.map((q, i) => { const [start, dur] = q; return { i, start, dur }; });
  const result = new Array(qs.length);
  for (const q of qs) {
    let best = -1;
    for (let c = freeAt.length - 1; c >= 0; c--) if (freeAt[c] <= q.start) { best = c; break; }
    if (best === -1 && freeAt.length < max) { freeAt.push(0); best = freeAt.length - 1; }
    if (best === -1) {
      let earliest = 0;
      for (let c = 1; c < freeAt.length; c++) if (freeAt[c] < freeAt[earliest]) earliest = c;
      best = earliest;
    }
    const begin = Math.max(q.start, freeAt[best]);
    freeAt[best] = begin + q.dur;
    result[q.i] = "client " + (best + 1) + " at " + begin + (begin > q.start ? " (waited " + (begin - q.start) + ")" : "");
  }
  return result;
}
