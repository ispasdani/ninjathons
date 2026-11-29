function virtualNodes(nodes, replicas, keyHashes) {
  const ring = [], owner = new Map();
  for (const nid of nodes) {
    for (let r = 0; r < replicas; r++) {
      const h = (nid * 10007 + r * 97) % 1000003;
      if (!owner.has(h)) { owner.set(h, nid); ring.push(h); }
    }
  }
  ring.sort((a, b) => a - b);
  const lookup = (kh) => {
    let lo = 0, hi = ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ring[mid] < kh) lo = mid + 1; else hi = mid;
    }
    const h = lo < ring.length ? ring[lo] : ring[0];
    return owner.get(h);
  };
  return keyHashes.map(lookup);
}
