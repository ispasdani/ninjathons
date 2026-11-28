function socialNetwork(events) {
  const follows = new Map(), pending = new Map(), posts = [], likes = new Map();
  const out = [];
  const set = (m, k) => { if (!m.has(k)) m.set(k, new Set()); return m.get(k); };
  for (const ev of events) {
    const [time, user, cmd, target, ...rest] = ev.split(" ");
    const t = Number(time);
    if (cmd === "request") {
      if (target === user) out.push("error: cannot follow yourself");
      else if (set(follows, user).has(target)) out.push("error: already following");
      else if (set(pending, target).has(user)) out.push("error: already requested");
      else { set(pending, target).add(user); out.push("requested"); }
    } else if (cmd === "accept" || cmd === "decline") {
      if (!set(pending, user).delete(target)) { out.push("error: no request from " + target); continue; }
      if (cmd === "accept") set(follows, target).add(user);
      out.push(cmd === "accept" ? target + " now follows " + user : "declined");
    } else if (cmd === "unfollow") {
      out.push(set(follows, user).delete(target) ? "unfollowed" : "error: not following");
    } else if (cmd === "post") {
      posts.push({ id: posts.length + 1, author: user, text: [target, ...rest].join(" "), at: t });
      out.push("posted #" + posts.length);
    } else if (cmd === "like") {
      const p = posts[Number(target) - 1];
      if (!p || (p.author !== user && !set(follows, user).has(p.author))) { out.push("error: no such post"); continue; }
      const l = set(likes, p.id);
      if (l.has(user)) l.delete(user); else l.add(user);
      out.push(p.id + " has " + l.size + " likes");
    } else if (cmd === "feed") {
      const visible = posts.filter((p) => p.author === user || set(follows, user).has(p.author)).sort((a, b) => b.at - a.at || b.id - a.id).slice(0, 5);
      out.push(visible.length ? visible.map((p) => "#" + p.id + " " + p.author + ": " + p.text + " (" + (likes.get(p.id)?.size ?? 0) + (likes.get(p.id)?.has(user) ? ", liked" : "") + ")").join(" | ") : "nothing yet");
    } else if (cmd === "suggest") {
      const mine = set(follows, user);
      const counts = new Map();
      for (const f of mine) for (const g of set(follows, f)) if (g !== user && !mine.has(g)) counts.set(g, (counts.get(g) ?? 0) + 1);
      const list = [...counts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 3).map(([n, c]) => n + " (" + c + ")");
      out.push(list.length ? list.join(", ") : "no suggestions");
    }
  }
  return out;
}
