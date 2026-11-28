function joinTables(users, orders, kind) {
  const out = [];
  const matchedUsers = new Set();
  const userIds = new Set(users.map((u) => u[0]));
  for (const u of users) {
    const mine = orders.filter((o) => o[1] === u[0]);
    if (mine.length) { matchedUsers.add(u[0]); for (const o of mine) out.push([u[0], o[0], o[2]]); }
    else if (kind === "LEFT" || kind === "FULL") out.push([u[0], -1, -1]);
  }
  if (kind === "RIGHT" || kind === "FULL") for (const o of orders) if (!userIds.has(o[1])) out.push([-1, o[0], o[2]]);
  if (kind === "RIGHT") return out.filter((r) => r[1] !== -1).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  return out.sort((a, b) => (a[0] === -1) - (b[0] === -1) || a[0] - b[0] || a[1] - b[1]);
}
