function memoRenders(components, events) {
  const parent = {}, memo = {}, uses = {}, order = [];
  for (const line of components) {
    const [name, par, kind, used] = line.split(" ");
    parent[name] = par;
    memo[name] = kind === "memo";
    uses[name] = used && used !== "-" ? used.split(",") : [];
    order.push(name);
  }
  const children = (n) => order.filter((c) => parent[c] === n);
  const state = {};
  return events.map((ev) => {
    const [owner, key, value] = ev.split(" ");
    const before = state[owner + "." + key];
    state[owner + "." + key] = value;
    if (before === value) return "-";
    const rendered = [];
    const changedKeys = new Set([key]);
    const visit = (n, forced) => {
      const propsChanged = uses[n].some((k) => changedKeys.has(k));
      if (!forced && memo[n] && !propsChanged) return;
      rendered.push(n);
      for (const c of children(n)) visit(c, false);
    };
    visit(owner, false);
    return rendered.join(" ");
  });
}
