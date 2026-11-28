function readContexts(nodes) {
  const parent = {}, provides = {}, reads = [];
  const defaults = {};
  const out = [];
  for (const line of nodes) {
    const [id, par, kind, ctx, value] = line.split(" ");
    if (kind === "default") { defaults[ctx] = value; continue; }
    parent[id] = par;
    if (kind === "provider") provides[id] = [ctx, value];
    else if (kind === "consumer") reads.push([id, ctx]);
  }
  for (const [id, ctx] of reads) {
    let cur = parent[id];
    let value = defaults[ctx] ?? "undefined";
    while (cur && cur !== "-") {
      if (provides[cur] && provides[cur][0] === ctx) { value = provides[cur][1]; break; }
      cur = parent[cur];
    }
    out.push(id + "=" + value);
  }
  return out;
}
