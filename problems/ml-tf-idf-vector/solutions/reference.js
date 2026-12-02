function tfIdf(docTokens, df, nDocs, vocab) {
  const counts = new Array(vocab.length).fill(0);
  const idx = new Map(vocab.map((w, i) => [w, i]));
  for (const t of docTokens) if (idx.has(t)) counts[idx.get(t)]++;
  return vocab.map((_, i) => {
    const tf = counts[i];
    if (tf === 0) return 0;
    const idf = Math.log((nDocs + 1) / (df[i] + 1)) + 1;
    return Math.floor(1000 * tf * idf);
  });
}

