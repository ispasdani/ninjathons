function bloomFilter(m, k, ops, values) {
  const bits = Array(m).fill(false);
  const out = [];
  let vi = 0;
  const hashes = (v) => Array.from({ length: k }, (_, i) => (v * (i + 1) * 2654435761) % m);
  for (const op of ops) {
    const v = values[vi++];
    const hs = hashes(v);
    if (op === 0) for (const h of hs) bits[h] = true;
    else out.push(hs.every((h) => bits[h]));
  }
  return out;
}
