function sanitizeFilename(name) {
  const bad = new Set(['/', '\\', ':', '?', '*', '"', '<', '>', '|']);
  let out = "";
  for (const ch of name) {
    if (bad.has(ch) || ch.charCodeAt(0) < 32) out += "_";
    else out += ch;
  }
  let s = out.trim();
  if (!s) s = "_";
  return s.slice(0, 64);
}
