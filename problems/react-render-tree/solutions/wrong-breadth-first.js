function renderTree(components, root) {
  const children = {};
  for (const line of components) {
    const [name, rest] = line.split(":");
    children[name.trim()] = rest.trim() ? rest.trim().split(/\s+/) : [];
  }
  const out = [];
  const counts = {};
  const q = [[root, 0]];
  for (let i = 0; i < q.length; i++) {
    const [name, depth] = q[i];
    counts[name] = (counts[name] ?? 0) + 1;
    out.push("  ".repeat(depth) + "<" + name + ">");
    for (const c of children[name] ?? []) q.push([c, depth + 1]);
  }
  out.push(Object.keys(counts).sort().map((k) => k + "x" + counts[k]).join(" "));
  return out;
}
