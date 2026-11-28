function sessionTimeline(maxAge, rolling, events) {
  const sessions = new Map();
  let cookie = null;
  let nextId = 1;
  const out = [];
  for (const ev of events) {
    const [time, cmd, arg] = ev.split(" ");
    const t = Number(time);
    let s = cookie !== null ? sessions.get(cookie) : undefined;
    if (s && t >= s.expires) { sessions.delete(cookie); s = undefined; }
    if (cmd === "login") {
      if (s) sessions.delete(cookie);
      cookie = "s" + nextId++;
      sessions.set(cookie, { user: arg, expires: t + maxAge });
      out.push("logged in as " + arg + " (new session " + cookie + ")");
    } else if (cmd === "logout") {
      if (s) sessions.delete(cookie);
      cookie = null;
      out.push("logged out");
    } else if (cmd === "request") {
      if (!s) { out.push("anonymous"); continue; }
      if (rolling) s.expires = t + maxAge;
      out.push(s.user + " (expires " + s.expires + ")");
    } else if (cmd === "clearCookies") {
      cookie = null;
      out.push("cookies cleared");
    } else if (cmd === "restore") {
      cookie = arg;
      out.push("cookie set to " + arg);
    }
  }
  return out;
}
