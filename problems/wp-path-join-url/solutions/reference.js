function joinUrlPath(base, rel) {
  const b = base.replace(/\/+$/,"");
  const r = rel.replace(/^\/+/, "");
  if (!b) return r;
  if (!r) return b;
  return b + "/" + r;
}
