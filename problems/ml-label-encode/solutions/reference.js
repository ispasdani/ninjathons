function labelEncode(items) {
  const seen = new Map();
  const out = [];
  for (const s of items) {
    if (!seen.has(s)) seen.set(s, seen.size);
    out.push(seen.get(s));
  }
  return out;
}

