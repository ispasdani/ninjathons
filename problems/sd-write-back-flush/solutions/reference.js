function writeBack(ops, keys, values) {
  const cache = new Map(), store = new Map(), dirty = new Set();
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const k = keys[i];
    if (ops[i] === 0) { cache.set(k, values[i]); dirty.add(k); }
    else if (ops[i] === 1) out.push(cache.has(k) ? cache.get(k) : -1);
    else if (ops[i] === 2) {
      for (const dk of dirty) store.set(dk, cache.get(dk));
      dirty.clear();
    } else out.push(store.has(k) ? store.get(k) : -1);
  }
  return out;
}
