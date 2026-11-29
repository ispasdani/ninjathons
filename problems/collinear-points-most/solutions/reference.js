function maxPoints(points) {
  const n = points.length;
  if (n <= 2) return n;
  let best = 0;
  const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
  for (let i = 0; i < n; i++) {
    const slopes = new Map();
    let same = 1;
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      let dx = points[j][0] - points[i][0];
      let dy = points[j][1] - points[i][1];
      if (dx === 0 && dy === 0) {
        same++;
        continue;
      }
      const g = gcd(dx, dy);
      dx /= g;
      dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
      }
      const key = dx + "," + dy;
      slopes.set(key, (slopes.get(key) || 0) + 1);
    }
    for (const cnt of slopes.values()) best = Math.max(best, cnt + same);
    best = Math.max(best, same);
  }
  return best;
}
