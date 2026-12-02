function parseQuery(qs) {
  const out = [];
  if (!qs) return out;
  for (const part of qs.split("&")) {
    if (!part || !part.includes("=")) continue;
    const eq = part.indexOf("=");
    const key = part.slice(0, eq);
    if (!key) continue;
    out.push(key + "=" + part.slice(eq + 1));
  }
  return out.sort();
}
