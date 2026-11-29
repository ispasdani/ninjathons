function coalesceGets(ops, keys) {
  const inflight = new Map();
  const out = [];
  let req = 0, ki = 0;
  for (const op of ops) {
    const k = keys[ki++];
    if (op === 0) {
      if (inflight.has(k)) out.push(inflight.get(k));
      else { inflight.set(k, req); out.push(req); }
      req++;
    } else inflight.delete(k);
  }
  return out;
}
