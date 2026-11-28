function membersOnly(users, events) {
  const roles = new Map(users.map((u) => { const [name, role] = u.split(":"); return [name, role]; }));
  const messages = [];
  const out = [];
  let me = null;
  for (const ev of events) {
    const [cmd, ...rest] = ev.split(" ");
    const arg = rest.join(" ");
    if (cmd === "login") { if (roles.has(arg)) { me = arg; out.push("hi " + arg); } else out.push("no such user"); }
    else if (cmd === "logout") { me = null; out.push("bye"); }
    else if (cmd === "join") {
      if (!me) out.push("401 log in first");
      else if (arg !== "open-sesame") out.push("403 wrong passcode");
      else { if (roles.get(me) === "visitor") roles.set(me, "member"); out.push("welcome to the club"); }
    }
    else if (cmd === "post") {
      if (!me) out.push("401 log in first");
      else { messages.push({ id: messages.length + 1, author: me, text: arg, deleted: false }); out.push("posted #" + messages.length); }
    }
    else if (cmd === "delete") {
      const m = messages[Number(arg) - 1];
      if (!me) out.push("401 log in first");
      else if (roles.get(me) !== "admin") out.push("403 admins only");
      else if (!m || m.deleted) out.push("404 no such message");
      else { m.deleted = true; out.push("deleted #" + arg); }
    }
    else if (cmd === "view") {
      const role = me ? roles.get(me) : "anonymous";
      const canSee = role === "member" || role === "admin";
      const list = messages.filter((m) => !m.deleted).map((m) => (canSee ? m.author + ": " : "Anonymous: ") + m.text + (role === "admin" ? " [#" + m.id + "]" : ""));
      out.push(list.length ? list.join(" | ") : "no messages");
    }
  }
  return out;
}
