function exactlyOnce(batchIds, processed) {
  const seenP = new Set(processed);
  const seenB = new Set();
  const out = [];
  for (const id of batchIds) {
    if (seenP.has(id) || seenB.has(id)) continue;
    seenB.add(id);
    out.push(id);
  }
  return out;
}
