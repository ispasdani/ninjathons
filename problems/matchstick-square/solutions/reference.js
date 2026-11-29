function makesquare(matchsticks) {
  if (!matchsticks.length) return false;
  const total = matchsticks.reduce((a, b) => a + b, 0);
  if (total % 4) return false;
  const side = total / 4;
  matchsticks = [...matchsticks].sort((a, b) => b - a);
  const sides = [0, 0, 0, 0];
  function bt(i) {
    if (i === matchsticks.length) return sides[0] === side;
    const v = matchsticks[i];
    const seen = new Set();
    for (let j = 0; j < 4; j++) {
      if (seen.has(sides[j]) || sides[j] + v > side) continue;
      seen.add(sides[j]);
      sides[j] += v;
      if (bt(i + 1)) {
        sides[j] -= v;
        return true;
      }
      sides[j] -= v;
    }
    return false;
  }
  return bt(0);
}
