function idempotentApply(keys, values) {
  const seen = new Map();
  const out = [];
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i], v = values[i];
    if (seen.has(k)) out.push(seen.get(k));
    else { seen.set(k, v); out.push(v); }
  }
  return out;
}
