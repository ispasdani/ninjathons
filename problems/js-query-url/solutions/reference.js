function buildUrl(base, params) {
  const url = new URL(base);
  const search = new URLSearchParams(url.search);
  for (const p of params) {
    const i = p.indexOf("=");
    const key = p.slice(0, i), value = p.slice(i + 1);
    if (value === "") search.delete(key);
    else search.append(key, value);
  }
  search.sort();
  const q = search.toString();
  return url.origin + url.pathname + (q ? "?" + q : "") + url.hash;
}
