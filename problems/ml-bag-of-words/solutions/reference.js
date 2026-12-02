function bagOfWords(tokens, vocab) {
  const idx = new Map(vocab.map((w, i) => [w, i]));
  const out = new Array(vocab.length).fill(0);
  for (const t of tokens) {
    if (idx.has(t)) out[idx.get(t)]++;
  }
  return out;
}

