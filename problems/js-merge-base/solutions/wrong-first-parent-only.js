function mergeBase(commits, a, b) {
  const parents = {}, time = {};
  for (const line of commits) {
    const [id, t, ...ps] = line.split(" ");
    parents[id] = ps;
    time[id] = Number(t);
  }
  const reach = (start) => {
    const seen = new Set([start]);
    const stack = [start];
    while (stack.length) for (const p of parents[stack.pop()].slice(0, 1)) if (!seen.has(p)) { seen.add(p); stack.push(p); }
    return seen;
  };
  const ra = reach(a), rb = reach(b);
  const common = [...ra].filter((x) => rb.has(x));
  if (!common.length) return "none";
  const dominated = new Set();
  for (const c of common) for (const anc of reach(c)) if (anc !== c) dominated.add(anc);
  const best = common.filter((c) => !dominated.has(c));
  best.sort((x, y) => time[y] - time[x] || (x < y ? -1 : 1));
  return best[0];
}
