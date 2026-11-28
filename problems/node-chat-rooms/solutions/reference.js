function chatServer(events) {
  const rooms = new Map();
  const out = [];
  const read = new Map();
  const dmKey = (a, b) => "dm:" + [a, b].sort().join(":");
  const room = (name) => { if (!rooms.has(name)) rooms.set(name, { members: new Set(), messages: [] }); return rooms.get(name); };
  for (const ev of events) {
    const [user, cmd, target, ...rest] = ev.split(" ");
    const text = rest.join(" ");
    if (cmd === "join") { room(target).members.add(user); read.set(user + "@" + target, room(target).messages.length); out.push(user + " joined " + target); }
    else if (cmd === "leave") { const r = rooms.get(target); if (r && r.members.delete(user)) out.push(user + " left " + target); else out.push("error: not in " + target); }
    else if (cmd === "say") {
      const r = rooms.get(target);
      if (!r || !r.members.has(user)) { out.push("error: not in " + target); continue; }
      if (!text.trim()) { out.push("error: empty message"); continue; }
      r.messages.push({ from: user, text });
      read.set(user + "@" + target, r.messages.length);
      out.push("sent");
    }
    else if (cmd === "dm") {
      if (target === user) { out.push("error: cannot message yourself"); continue; }
      const key = dmKey(user, target);
      const r = room(key);
      r.members.add(user); r.members.add(target);
      if (!text.trim()) { out.push("error: empty message"); continue; }
      r.messages.push({ from: user, text });
      read.set(user + "@" + key, r.messages.length);
      if (!read.has(target + "@" + key)) read.set(target + "@" + key, 0);
      out.push("sent");
    }
    else if (cmd === "open") {
      const key = target.startsWith("@") ? dmKey(user, target.slice(1)) : target;
      const r = rooms.get(key);
      if (!r || !r.members.has(user)) { out.push("error: not in " + target); continue; }
      const last = r.messages.slice(-3).map((m) => m.from + ": " + m.text);
      read.set(user + "@" + key, r.messages.length);
      out.push(last.length ? last.join(" | ") : "no messages");
    }
    else if (cmd === "inbox") {
      const lines = [];
      for (const [key, r] of [...rooms].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
        if (!r.members.has(user)) continue;
        const unread = r.messages.length - (read.get(user + "@" + key) ?? r.messages.length);
        if (unread > 0) lines.push((key.startsWith("dm:") ? "@" + key.slice(3).split(":").find((n) => n !== user) : key) + " " + unread);
      }
      out.push(lines.length ? lines.join(", ") : "all caught up");
    }
  }
  return out;
}
