function consistentHash(ring, keyHashes) {
  const out = [];
  for (const kh of keyHashes) {
    let lo = 0, hi = ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ring[mid] < kh) lo = mid + 1; else hi = mid;
    }
    out.push(lo < ring.length ? ring[lo] : ring[0]);
  }
  return out;
}
