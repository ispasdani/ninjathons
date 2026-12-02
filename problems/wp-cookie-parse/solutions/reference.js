function parseCookie(header) {
  const out = [];
  for (const part of header.split(";")) {
    const p = part.trim();
    if (!p || !p.includes("=")) continue;
    const eq = p.indexOf("=");
    const key = p.slice(0, eq).trim();
    if (!key) continue;
    out.push(key + "=" + p.slice(eq + 1).trim());
  }
  return out.sort();
}
