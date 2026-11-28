function runQueries(elements, queries) {
  const els = elements.map((line) => {
    const [role, name, label, text, testId] = line.split("|");
    return { role, name, label, text, testId };
  });
  const match = (by, arg) => {
    const want = arg.toLowerCase();
    return els.map((e, i) => [e, i]).filter(([e]) => {
      if (by === "Role") { const [role, name] = arg.split(" name="); return e.role === role && (name === undefined || e.name === name); }
      if (by === "LabelText") return e.label === arg;
      if (by === "Text") return e.text === arg;
      if (by === "TestId") return e.testId === arg;
      if (by === "PlaceholderText") return false;
      return false;
    }).map(([, i]) => i);
  };
  return queries.map((q) => {
    const sp = q.indexOf(" ");
    const fn = q.slice(0, sp), arg = q.slice(sp + 1);
    const m = /^(get|query|getAll|queryAll)By(Role|LabelText|Text|TestId)$/.exec(fn);
    const found = match(m[2], arg);
    const kind = m[1];
    if (kind === "get") return found.length === 1 ? String(found[0]) : found.length === 0 ? "error: not found" : "error: multiple";
    if (kind === "query") return found.length === 1 ? String(found[0]) : found.length === 0 ? "null" : "error: multiple";
    if (kind === "getAll") return found.length ? found.join(",") : "error: not found";
    return found.length ? found.join(",") : "[]";
  });
}
