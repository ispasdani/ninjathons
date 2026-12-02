function topKAccuracy(yTrue, predScores, k) {
  let correct = 0;
  for (let s = 0; s < yTrue.length; s++) {
    const row = predScores[s];
    const idx = row.map((score, c) => [c, score]);
    idx.sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0] - b[0]));
    const top = new Set(idx.slice(0, k).map((t) => t[0]));
    if (top.has(yTrue[s])) correct++;
  }
  return Math.floor((10000 * correct) / yTrue.length);
}

