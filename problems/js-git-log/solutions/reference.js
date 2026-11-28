function gitLog(commits, head) {
  const info = {};
  for (const line of commits) {
    const [id, time, ...parents] = line.split(" ");
    info[id] = { time: Number(time), parents };
  }
  const seen = new Set([head]);
  const stack = [head];
  while (stack.length) {
    const id = stack.pop();
    for (const p of info[id].parents) if (!seen.has(p)) { seen.add(p); stack.push(p); }
  }
  return [...seen].sort((a, b) => info[b].time - info[a].time || (a < b ? -1 : 1));
}
