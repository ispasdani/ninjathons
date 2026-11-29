function healthyPool(ops, server, nServers) {
  const healthy = Array(nServers).fill(true);
  let rr = 0, si = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) { healthy[server[si++]] = false; }
    else if (op === 1) { healthy[server[si++]] = true; }
    else {
      const alive = [];
      for (let i = 0; i < nServers; i++) if (healthy[i]) alive.push(i);
      if (!alive.length) out.push(-1);
      else { out.push(alive[rr % alive.length]); rr++; }
    }
  }
  return out;
}
