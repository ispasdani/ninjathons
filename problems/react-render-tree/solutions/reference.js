function renderTree(components, root) {
  const children = {};
  for (const line of components) {
    const [name, rest] = line.split(":");
    children[name.trim()] = rest.trim() ? rest.trim().split(/\s+/) : [];
  }
  const out = [];
  const counts = {};
  function render(name, depth) {
    counts[name] = (counts[name] ?? 0) + 1;
    out.push("  ".repeat(depth) + "<" + name + ">");
    for (const c of children[name] ?? []) render(c, depth + 1);
  }
  render(root, 0);
  out.push(Object.keys(counts).sort().map((k) => k + "x" + counts[k]).join(" "));
  return out;
}
