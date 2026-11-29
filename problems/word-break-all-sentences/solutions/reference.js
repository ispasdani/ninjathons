function wordBreak(s, wordDict) {
  const words = new Set(wordDict);
  const n = s.length;
  const byEnd = Array.from({ length: n + 1 }, () => []);
  byEnd[0] = [""];
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      const w = s.slice(j, i);
      if (!words.has(w)) continue;
      for (const pref of byEnd[j]) {
        const sent = (pref ? pref + " " : "") + w;
        byEnd[i].push(sent);
      }
    }
  }
  return byEnd[n].sort();
}
