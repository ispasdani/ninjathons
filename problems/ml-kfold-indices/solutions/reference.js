function kFoldIndices(n, k, fold) {
  const out = [];
  for (let i = fold; i < n; i += k) out.push(i);
  return out;
}

