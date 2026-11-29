function quorumRead(values, valid, r) {
  const picked = [];
  for (let i = 0; i < values.length; i++) {
    if (valid[i]) {
      picked.push(values[i]);
      if (picked.length === r) break;
    }
  }
  if (picked.length < r) return -1;
  const counts = new Map();
  for (const v of picked) counts.set(v, (counts.get(v) || 0) + 1);
  let best = -1, bestC = 0, tie = false;
  for (const [v, c] of counts) {
    if (c > bestC) { best = v; bestC = c; tie = false; }
    else if (c === bestC) tie = true;
  }
  return tie ? -1 : best;
}
