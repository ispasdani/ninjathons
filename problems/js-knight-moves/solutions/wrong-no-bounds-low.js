function knightMoves(n, start, end, blocked) {
  const key = (r, c) => r * n + c;
  const wall = new Set(blocked.map(([r, c]) => key(r, c)));
  if (wall.has(key(start[0], start[1])) || wall.has(key(end[0], end[1]))) return -1;
  const dist = new Map([[key(start[0], start[1]), 0]]);
  const queue = [start];
  const moves = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  for (let i = 0; i < queue.length; i++) {
    const [r, c] = queue[i];
    const d = dist.get(key(r, c));
    if (r === end[0] && c === end[1]) return d;
    for (const [dr, dc] of moves) {
      const nr = r + dr, nc = c + dc;
      if (nr >= n || nc >= n || nr < -2 || nc < -2) continue;
      const k = key(nr, nc);
      if (wall.has(k) || dist.has(k)) continue;
      dist.set(k, d + 1);
      queue.push([nr, nc]);
    }
  }
  return -1;
}
