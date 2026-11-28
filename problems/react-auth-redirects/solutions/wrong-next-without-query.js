function navigate(events) {
  let user = null;
  let location = "/";
  const out = [];
  const isProtected = (p) => p === "/dashboard" || p.startsWith("/dashboard/") || p.startsWith("/admin") || p === "/settings";
  const go = (path) => {
    const bare = path.split("?")[0];
    if (!user && isProtected(bare)) return "/login?next=" + encodeURIComponent(bare);
    if (user && bare === "/login") return "/dashboard";
    if (user && bare.startsWith("/admin") && user.role !== "admin") return "/forbidden";
    return path;
  };
  for (const ev of events) {
    const [cmd, arg] = ev.split(" ");
    if (cmd === "visit") location = go(arg);
    else if (cmd === "login") {
      user = { role: arg };
      const next = location.startsWith("/login?next=") ? decodeURIComponent(location.slice(12)) : null;
      location = go(next ?? (location === "/login" ? "/dashboard" : location));
    } else if (cmd === "logout") {
      user = null;
      location = go(location);
    }
    out.push(location);
  }
  return out;
}
