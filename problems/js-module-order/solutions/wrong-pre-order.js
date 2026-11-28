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
    order.push(name);
    for (const d of deps[name]) visit(d);
  }
  visit(entry);
  return order;
}
