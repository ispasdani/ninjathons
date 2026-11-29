function findSubstring(s, words) {
  if (!words.length) return [];
  const wlen = words[0].length;
  const nwords = words.length;
  if (wlen * nwords > s.length) return [];
  const freq = new Map();
  for (const w of words) freq.set(w, (freq.get(w) || 0) + 1);
  const out = [];
  for (let start = 0; start < wlen; start++) {
    let left = start;
    const counts = new Map();
    let used = 0;
    for (let r = start; r <= s.length - wlen; r += wlen) {
      const w = s.slice(r, r + wlen);
      if (!freq.has(w)) {
        counts.clear();
        used = 0;
        left = r + wlen;
        continue;
      }
      counts.set(w, (counts.get(w) || 0) + 1);
      used++;
      while (counts.get(w) > freq.get(w)) {
        const lw = s.slice(left, left + wlen);
        counts.set(lw, counts.get(lw) - 1);
        used--;
        left += wlen;
      }
      if (used === nwords) out.push(left);
    }
  }
  return [...out].sort((a, b) => a - b);
}
