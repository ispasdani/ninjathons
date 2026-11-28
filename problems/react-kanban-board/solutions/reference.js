function runKanban(columns, ops) {
  const cols = columns.map((c) => { const [name, limit] = c.split(":"); return { name, limit: limit === undefined ? Infinity : Number(limit), cards: [] }; });
  const find = (name) => cols.find((c) => c.name === name);
  const locate = (card) => { for (const c of cols) { const i = c.cards.indexOf(card); if (i !== -1) return [c, i]; } return null; };
  const out = [];
  for (const op of ops) {
    const [cmd, card, col, pos] = op.split(" ");
    if (cmd === "add") {
      const c = find(col);
      if (!c) out.push("error: no column " + col);
      else if (locate(card)) out.push("error: " + card + " exists");
      else if (c.cards.length >= c.limit) out.push("error: " + col + " is full");
      else c.cards.push(card);
    } else if (cmd === "move") {
      const from = locate(card), to = find(col);
      if (!from) { out.push("error: no card " + card); continue; }
      if (!to) { out.push("error: no column " + col); continue; }
      const [fc, fi] = from;
      if (fc !== to && to.cards.length >= to.limit) { out.push("error: " + col + " is full"); continue; }
      fc.cards.splice(fi, 1);
      const p = pos === undefined ? to.cards.length : Math.max(0, Math.min(Number(pos), to.cards.length));
      to.cards.splice(p, 0, card);
    } else if (cmd === "delete") {
      const from = locate(card);
      if (!from) out.push("error: no card " + card);
      else from[0].cards.splice(from[1], 1);
    } else if (cmd === "show") {
      out.push(cols.map((c) => c.name + (c.limit === Infinity ? "" : "(" + c.cards.length + "/" + c.limit + ")") + ": " + (c.cards.join(" ") || "-")).join(" | "));
    }
  }
  return out;
}
