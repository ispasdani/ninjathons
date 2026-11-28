function evaluationOrder(modules, entry) {
  const deps = {};
  for (const line of modules) {
    const [name, rest] = line.split(":");
    deps[name.trim()] = rest.trim() ? rest.trim().split(" ") : [];
  }
  const state = {};
  const order = [];
  function visit(name) {
    if (state[name]) return;
    state[name] = "visiting";
    for (const d of [...deps[name]].reverse()) visit(d);
    state[name] = "done";
    order.push(name);
  }
  visit(entry);
  return order;
}
