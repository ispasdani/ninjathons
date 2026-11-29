function trapRainWater(heightMap) {
  const m = heightMap.length;
  if (!m) return 0;
  const n = heightMap[0].length;
  const vis = Array.from({ length: m }, () => Array(n).fill(false));
  const heap = [];
  const push = (h, r, c) => {
    let i = heap.length;
    heap.push([h, r, c]);
    while (i) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (!heap.length) return top;
    heap[0] = last;
    let i = 0;
    while (true) {
      let l = i * 2 + 1, r = i * 2 + 2, s = i;
      if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
      if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]];
      i = s;
    }
    return top;
  };
  for (let i = 0; i < m; i++) {
    for (const j of [0, n - 1]) {
      push(heightMap[i][j], i, j);
      vis[i][j] = true;
    }
  }
  for (let j = 0; j < n; j++) {
    for (const i of [0, m - 1]) {
      if (!vis[i][j]) {
        push(heightMap[i][j], i, j);
        vis[i][j] = true;
      }
    }
  }
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  let water = 0;
  while (heap.length) {
    const [h, r, c] = pop();
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || vis[nr][nc]) continue;
      vis[nr][nc] = true;
      water += Math.max(0, h - heightMap[nr][nc]);
      push(Math.max(h, heightMap[nr][nc]), nr, nc);
    }
  }
  return water;
}
