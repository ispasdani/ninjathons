function leastConnections(nServers, ops, server) {
  const active = Array(nServers).fill(0);
  const out = [];
  let si = 0;
  for (const op of ops) {
    if (op === 0) {
      let best = 0;
      for (let s = 1; s < nServers; s++) {
        if (active[s] < active[best] || (active[s] === active[best] && s < best)) best = s;
      }
      active[best]++;
      out.push(best);
    } else {
      const s = server[si++];
      active[s] = Math.max(0, active[s] - 1);
    }
  }
  return out;
}
