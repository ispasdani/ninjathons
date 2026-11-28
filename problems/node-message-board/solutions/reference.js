function messageBoard(requests) {
  const messages = [];
  const out = [];
  const ago = (from, now) => {
    const s = now - from;
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago";
    return Math.floor(s / 86400) + " d ago";
  };
  for (const req of requests) {
    const [time, method, path, ...rest] = req.split(" ");
    const now = Number(time);
    if (method === "POST" && path === "/new") {
      const [user, ...words] = rest.join(" ").split("|");
      const text = words.join("|").trim();
      const name = (user ?? "").trim();
      if (!name || name.length > 20) { out.push("400 name must be 1 to 20 characters"); continue; }
      if (!text || text.length > 200) { out.push("400 message must be 1 to 200 characters"); continue; }
      messages.push({ id: messages.length + 1, user: name, text, at: now });
      out.push("302 /");
    } else if (method === "GET" && path === "/") {
      const list = [...messages].reverse().slice(0, 5);
      out.push("200 " + (list.length ? list.map((m) => m.user + ": " + m.text + " (" + ago(m.at, now) + ")").join(" | ") : "no messages yet"));
    } else if (method === "GET" && path.startsWith("/messages/")) {
      const id = Number(path.slice(10));
      const m = Number.isInteger(id) ? messages[id - 1] : undefined;
      out.push(m ? "200 #" + m.id + " " + m.user + ": " + m.text : "404 no such message");
    } else out.push("404 not found");
  }
  return out;
}
