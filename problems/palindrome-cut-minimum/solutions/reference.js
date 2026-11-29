function minCut(s) {
  const n = s.length;
  const pal = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
    }
  }
  const cuts = Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (pal[0][i]) cuts[i] = 0;
    else {
      let best = Infinity;
      for (let j = 0; j < i; j++) if (pal[j + 1][i]) best = Math.min(best, cuts[j] + 1);
      cuts[i] = best;
    }
  }
  return cuts[n - 1];
}
