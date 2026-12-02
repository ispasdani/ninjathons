function uniqueByKey(keys, vals) {
  const seen = new Set();
  const out = [];
  for (let i = 0; i < keys.length; i++) {
    if (seen.has(keys[i])) continue;
    seen.add(keys[i]);
    out.push(vals[i]);
  }
  return out;
}
