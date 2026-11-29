function shortestBridge(grid) {
  const n = grid.length;
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  const neigh = (r, c) => dirs.map(([dr, dc]) => [r + dr, c + dc]).filter(([nr, nc]) => nr >= 0 && nr < n && nc >= 0 && nc < n);
  let start = null;
  for (let r = 0; r < n && !start; r++) for (let c = 0; c < n; c++) if (grid[r][c]) { start = [r, c]; break; }
  const island = new Set([start[0] + "," + start[1]]);
  const dq = [start];
  for (let qi = 0; qi < dq.length; qi++) {
    const [r, c] = dq[qi];
    for (const [nr, nc] of neigh(r, c)) {
      const key = nr + "," + nc;
      if (grid[nr][nc] && !island.has(key)) { island.add(key); dq.push([nr, nc]); }
    }
  }
  const seen = new Set(island);
  const q = [];
  for (const key of island) {
    const [r, c] = key.split(",").map(Number);
    for (const [nr, nc] of neigh(r, c)) {
      const nk = nr + "," + nc;
      if (!grid[nr][nc] && !seen.has(nk)) { seen.add(nk); q.push([nr, nc, 1]); }
    }
  }
  let qi = 0;
  while (qi < q.length) {
    const [r, c, d] = q[qi++];
    for (const [nr, nc] of neigh(r, c)) {
      const nk = nr + "," + nc;
      if (seen.has(nk)) continue;
      if (grid[nr][nc]) return d;
      seen.add(nk);
      q.push([nr, nc, d + 1]);
    }
  }
  return 0;
}
