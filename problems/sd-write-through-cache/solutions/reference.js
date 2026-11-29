function writeThrough(ops, keys, values) {
  const cache = new Map(), store = new Map(), out = [];
  for (let i = 0; i < ops.length; i++) {
    const k = keys[i];
    if (ops[i] === 0) {
      cache.set(k, values[i]);
      store.set(k, values[i]);
    } else if (ops[i] === 1) {
      out.push(cache.has(k) ? cache.get(k) : (store.has(k) ? store.get(k) : -1));
    } else cache.delete(k);
  }
  return out;
}
