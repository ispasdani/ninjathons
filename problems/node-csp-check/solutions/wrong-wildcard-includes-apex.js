function checkCsp(policy, pageOrigin, loads) {
  const directives = {};
  for (const part of policy.split(";")) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) continue;
    const name = tokens[0].toLowerCase();
    if (!(name in directives)) directives[name] = tokens.slice(1);
  }
  const fallback = { "script-src": "default-src", "style-src": "default-src", "img-src": "default-src", "connect-src": "default-src", "font-src": "default-src", "frame-src": "default-src" };
  return loads.map((l) => {
    const [type, url] = l.split(" ");
    const dir = type + "-src";
    const sources = directives[dir] ?? directives[fallback[dir]];
    if (!sources) return "allowed";
    if (url === "inline") return sources.includes("'unsafe-inline'") ? "allowed" : "blocked by " + (directives[dir] ? dir : "default-src");
    const u = new URL(url, pageOrigin);
    const ok = sources.some((s) => {
      if (s === "*") return u.protocol === "https:" || u.protocol === "http:";
      if (s === "'self'") return u.origin === new URL(pageOrigin).origin;
      if (s === "'none'") return false;
      if (s.endsWith(":") && !s.includes("/")) return u.protocol === s;
      const m = /^(?:(https?):\/\/)?(\*\.)?([^/:]+)(?::(\d+))?(\/.*)?$/.exec(s);
      if (!m) return false;
      if (m[1] && u.protocol !== m[1] + ":") return false;
      if (!m[1] && u.protocol !== new URL(pageOrigin).protocol && !(new URL(pageOrigin).protocol === "http:" && u.protocol === "https:")) return false;
      const host = u.hostname;
      if (m[2]) { if (!host.endsWith("." + m[3]) && host !== m[3]) return false; }
      else if (host !== m[3]) return false;
      if (m[4] && u.port !== m[4]) return false;
      if (!m[4] && u.port !== "") return false;
      if (m[5] && m[5] !== "/" && !(m[5].endsWith("/") ? u.pathname.startsWith(m[5]) : u.pathname === m[5])) return false;
      return true;
    });
    return ok ? "allowed" : "blocked by " + (directives[dir] ? dir : "default-src");
  });
}
