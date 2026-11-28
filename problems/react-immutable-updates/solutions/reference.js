function immutableUpdates(stateJson, ops) {
  let state = JSON.parse(stateJson);
  const out = [];
  const parsePath = (p) => p.split(".").map((s) => (/^\d+$/.test(s) ? Number(s) : s));
  function setIn(obj, path, fn, prefix, changed) {
    if (path.length === 0) return fn(obj);
    const [head, ...rest] = path;
    const copy = Array.isArray(obj) ? [...obj] : { ...obj };
    const childPath = prefix ? prefix + "." + head : String(head);
    const before = obj[head];
    const after = setIn(before, rest, fn, childPath, changed);
    if (after === before) return obj;
    copy[head] = after;
    if (after !== null && typeof after === "object") changed.push(childPath);
    return copy;
  }
  for (const op of ops) {
    const [cmd, path, raw] = op.split(" ");
    const value = raw === undefined ? undefined : JSON.parse(raw);
    const changed = [];
    const fn = {
      set: (v) => (Object.is(v, value) ? v : value),
      push: (arr) => [...arr, value],
      remove: (arr) => arr.filter((_, i) => i !== value),
      toggle: (v) => !v,
    }[cmd];
    const next = setIn(state, parsePath(path), fn, "", changed);
    if (next !== state) changed.push("root");
    state = next;
    out.push(changed.length ? changed.sort().join(",") : "no change");
  }
  out.push(JSON.stringify(state));
  return out;
}
