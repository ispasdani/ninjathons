function hotKeys(keys, threshold) {
  const c = new Map();
  for (const k of keys) c.set(k, (c.get(k) || 0) + 1);
  return [...c.entries()].filter(([, v]) => v >= threshold).map(([k]) => k).sort((a, b) => a - b);
}
