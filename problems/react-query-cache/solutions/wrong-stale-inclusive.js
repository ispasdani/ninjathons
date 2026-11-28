function cacheRequests(requests, staleTime, cacheTime) {
  const cache = new Map();
  const out = [];
  for (const r of requests) {
    const [key, t, ...flags] = r.split(" ");
    const now = Number(t);
    if (flags.includes("invalidate")) { const e = cache.get(key); if (e) e.fetchedAt = -Infinity; out.push(key + " invalidated"); continue; }
    const e = cache.get(key);
    if (!e || now - e.lastUsed > cacheTime) {
      cache.set(key, { fetchedAt: now, lastUsed: now });
      out.push(key + " loading");
    } else if (now - e.fetchedAt <= staleTime) {
      e.lastUsed = now;
      out.push(key + " fresh");
    } else {
      e.lastUsed = now;
      e.fetchedAt = now;
      out.push(key + " stale, refetching");
    }
  }
  return out;
}
