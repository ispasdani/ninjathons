function hashBuckets(keys, capacity, loadFactor) {
  const hash = (key, cap) => {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % cap;
    return h;
  };
  let cap = capacity;
  const stored = [];
  const set = new Set();
  const out = [];
  for (const key of keys) {
    if (!set.has(key)) {
      set.add(key);
      stored.push(key);
      if (stored.length >= cap * loadFactor) {
        cap *= 2;
        out.push("grow " + cap);
      }
    }
    out.push(key + " -> " + hash(key, cap));
  }
  const counts = new Array(cap).fill(0);
  for (const k of stored) counts[hash(k, cap)]++;
  out.push("longest " + Math.max(...counts));
  return out;
}
