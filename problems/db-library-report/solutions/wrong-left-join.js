function libraryReport(books, members, loans, today) {
  const day = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000;
  const title = new Map(books.map((b) => { const [id, t] = b.split("|"); return [id, t]; }));
  const member = new Map(members.map((m) => { const [id, name] = m.split("|"); return [id, name]; }));
  const t = day(today);
  const per = new Map();
  for (const l of loans) {
    const [memberId, bookId, due, returned] = l.split("|");
    const end = returned ? day(returned) : t;
    const late = end - day(due);
    if (late <= 0) continue;
    const fine = Math.min(late * 25, 1000);
    const entry = per.get(memberId) ?? { fine: 0, items: [] };
    entry.fine += fine;
    entry.items.push(title.get(bookId) + " (" + late + " days" + (returned ? "" : ", not returned") + ")");
    per.set(memberId, entry);
  }
  for (const [id] of per) if (!member.has(id)) member.set(id, id);
  const rows = [...per.entries()].sort((a, b) => b[1].fine - a[1].fine || (member.get(a[0]) < member.get(b[0]) ? -1 : 1));
  if (!rows.length) return ["no overdue loans"];
  const total = rows.reduce((s, [, e]) => s + e.fine, 0);
  return [...rows.map(([id, e]) => member.get(id) + ": " + (e.fine / 100).toFixed(2) + " for " + e.items.join(", ")), "total " + (total / 100).toFixed(2)];
}
