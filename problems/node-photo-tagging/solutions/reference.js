function photoTagging(characters, events) {
  const chars = new Map(characters.map((c) => { const [name, x1, y1, x2, y2] = c.split(" "); return [name, [x1, y1, x2, y2].map(Number)]; }));
  const games = new Map();
  const board = [];
  const out = [];
  for (const ev of events) {
    const [time, cmd, game, ...rest] = ev.split(" ");
    const t = Number(time);
    if (cmd === "start") { games.set(game, { start: t, found: new Set(), done: false }); out.push(game + " started"); continue; }
    const g = games.get(game);
    if (!g) { out.push("404 no such game"); continue; }
    if (cmd === "guess") {
      if (g.done) { out.push("409 game over"); continue; }
      const [name, px, py, w, h] = rest;
      const box = chars.get(name);
      if (!box) { out.push("400 unknown character"); continue; }
      const x = Number(px) / Number(w), y = Number(py) / Number(h);
      const hit = x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3];
      if (!hit) { out.push("miss"); continue; }
      if (g.found.has(name)) { out.push("already found " + name); continue; }
      g.found.add(name);
      if (g.found.size === chars.size) { g.done = true; g.time = t - g.start; out.push("found " + name + ", all found in " + g.time + "s"); }
      else out.push("found " + name + " (" + g.found.size + "/" + chars.size + ")");
    } else if (cmd === "name") {
      if (!g.done) { out.push("409 not finished"); continue; }
      if (g.named) { out.push("409 already named"); continue; }
      g.named = true;
      board.push({ name: rest.join(" ").trim().slice(0, 12) || "anonymous", time: g.time, at: board.length });
      board.sort((a, b) => a.time - b.time || a.at - b.at);
      out.push("leaderboard: " + board.slice(0, 3).map((b, i) => (i + 1) + ". " + b.name + " " + b.time + "s").join(", "));
    }
  }
  return out;
}
