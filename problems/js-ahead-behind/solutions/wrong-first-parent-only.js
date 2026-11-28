function aheadBehind(commits, local, remote) {
  const parents = {};
  for (const line of commits) {
    const [id, ...ps] = line.split(" ");
    parents[id] = ps;
  }
  const reach = (start) => {
    const seen = new Set([start]);
    const stack = [start];
    while (stack.length) for (const p of parents[stack.pop()].slice(0, 1)) if (!seen.has(p)) { seen.add(p); stack.push(p); }
    return seen;
  };
  const a = reach(local), b = reach(remote);
  let ahead = 0, behind = 0;
  for (const x of a) if (!b.has(x)) ahead++;
  for (const x of b) if (!a.has(x)) behind++;
  return [ahead, behind];
}
