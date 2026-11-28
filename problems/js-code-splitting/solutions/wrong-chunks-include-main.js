function splitChunks(modules, entry) {
  const stat = {}, dyn = {};
  for (const line of modules) {
    const [name, rest] = line.split(":");
    const [s, d] = rest.split("|");
    stat[name.trim()] = s.trim() ? s.trim().split(" ") : [];
    dyn[name.trim()] = d && d.trim() ? d.trim().split(" ") : [];
  }
  function reach(start, skip) {
    const seen = new Set();
    const stack = [start];
    while (stack.length) {
      const m = stack.pop();
      if (seen.has(m) || skip.has(m)) continue;
      seen.add(m);
      for (const s of stat[m]) stack.push(s);
    }
    return seen;
  }
  const main = reach(entry, new Set());
  const out = ["main: " + [...main].sort().join(" ")];
  const starts = new Set();
  const queue = [...main];
  const done = new Set(main);
  const chunks = [];
  while (queue.length) {
    const m = queue.shift();
    for (const target of dyn[m]) {
      if (starts.has(target) || main.has(target)) continue;
      starts.add(target);
      const mods = reach(target, new Set());
      chunks.push([target, [...mods].sort()]);
      for (const x of mods) if (!done.has(x)) { done.add(x); queue.push(x); }
    }
  }
  chunks.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  for (const [t, mods] of chunks) out.push(t + ": " + mods.join(" "));
  return out;
}
