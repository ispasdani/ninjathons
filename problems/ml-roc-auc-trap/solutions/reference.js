function rocAuc(yTrue, scores) {
  let pos = 0;
  for (const y of yTrue) if (y === 1) pos++;
  const neg = yTrue.length - pos;
  if (pos === 0 || neg === 0) return 0;
  const n = yTrue.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((i, j) => scores[i] - scores[j]);
  const ranks = new Array(n).fill(0);
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && scores[order[j]] === scores[order[i]]) j++;
    const avg = (i + 1 + j) / 2;
    for (let t = i; t < j; t++) ranks[order[t]] = avg;
    i = j;
  }
  let sumPos = 0;
  for (let t = 0; t < n; t++) if (yTrue[t] === 1) sumPos += ranks[t];
  const auc = (sumPos - (pos * (pos + 1)) / 2) / (pos * neg);
  return Math.floor(10000 * auc);
}

