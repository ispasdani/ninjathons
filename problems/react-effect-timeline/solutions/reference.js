function effectLog(effects, renders) {
  const specs = effects.map((e) => {
    const [name, deps] = e.split(" ");
    return { name, deps: deps === "none" ? null : deps === "[]" ? [] : deps.split(",") };
  });
  const out = [];
  let prev = null;
  for (const r of renders) {
    if (r === "unmount") {
      if (prev) for (const s of specs) out.push("cleanup " + s.name);
      prev = null;
      continue;
    }
    const props = Object.fromEntries(r.split(" ").filter(Boolean).map((p) => p.split("=")));
    out.push("render");
    const due = specs.filter((s) => !prev || s.deps === null || s.deps.some((d) => !Object.is(props[d], prev[d])));
    if (prev) for (const s of due) out.push("cleanup " + s.name);
    for (const s of due) out.push("run " + s.name);
    prev = props;
  }
  return out;
}
