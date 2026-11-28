function runTodos(ops) {
  const projects = new Map([["Inbox", []]]);
  const out = [];
  const rank = { high: 0, medium: 1, low: 2 };
  for (const op of ops) {
    const p = op.split("|");
    const cmd = p[0];
    if (cmd === "project") {
      if (projects.has(p[1])) out.push("error: project exists");
      else projects.set(p[1], []);
    } else if (cmd === "add") {
      const list = projects.get(p[1]);
      if (!list) { out.push("error: no project"); continue; }
      if (list.some((t) => t.title === p[2])) { out.push("error: duplicate"); continue; }
      list.push({ title: p[2], due: p[3], priority: p[4], done: false });
    } else if (cmd === "done" || cmd === "delete") {
      const list = projects.get(p[1]);
      const i = list ? list.findIndex((t) => t.title === p[2]) : -1;
      if (i === -1) { out.push("error: no todo"); continue; }
      if (cmd === "done") list[i].done = !list[i].done;
      else list.splice(i, 1);
    } else if (cmd === "move") {
      const from = projects.get(p[1]), to = projects.get(p[3]);
      const i = from ? from.findIndex((t) => t.title === p[2]) : -1;
      if (i === -1 || !to) { out.push("error: cannot move"); continue; }
      if (to.some((t) => t.title === p[2])) { out.push("error: duplicate"); continue; }
      to.push(from.splice(i, 1)[0]);
    } else if (cmd === "drop") {
      if (p[1] === "Inbox" || !projects.has(p[1])) { out.push("error: cannot drop"); continue; }
      projects.get("Inbox").push(...projects.get(p[1]).filter((t) => !projects.get("Inbox").some((x) => x.title === t.title)));
      projects.delete(p[1]);
    } else if (cmd === "list") {
      const list = projects.get(p[1]);
      if (!list) { out.push("error: no project"); continue; }
      const sorted = [...list].sort((a, b) => (a.done - b.done) || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0) || rank[a.priority] - rank[b.priority]);
      out.push(p[1] + ": " + (sorted.length ? sorted.map((t) => (t.done ? "[x] " : "[ ] ") + t.title + " (" + t.due + ", " + t.priority + ")").join("; ") : "nothing to do"));
    } else if (cmd === "projects") {
      out.push([...projects.keys()].map((k) => k + "(" + projects.get(k).filter((t) => !t.done).length + ")").join(" "));
    }
  }
  return out;
}
