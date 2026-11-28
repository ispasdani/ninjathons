function matchRoutes(routes, urls) {
  const score = (pattern) => {
    const segs = pattern.split("/").filter(Boolean);
    let s = 0;
    for (const seg of segs) s += seg === "*" ? -2 : seg.startsWith(":") ? 3 : 10;
    return [segs.includes("*") ? 0 : 1, s, segs.length];
  };
  const ranked = routes.map((p, i) => ({ p, i, sc: score(p) })).sort((a, b) => b.sc[0] - a.sc[0] || b.sc[1] - a.sc[1] || b.sc[2] - a.sc[2] || a.i - b.i);
  return urls.map((url) => {
    const path = url.split(/[?#]/)[0];
    const segs = path.split("/").filter(Boolean).map(decodeURIComponent);
    for (const { p } of ranked) {
      const ps = p.split("/").filter(Boolean);
      const params = {};
      let ok = true, i = 0;
      for (; i < ps.length; i++) {
        if (ps[i] === "*") { params["*"] = segs.slice(i).join("/"); i = segs.length; break; }
        if (i >= segs.length) { ok = false; break; }
        if (ps[i].startsWith(":")) params[ps[i].slice(1)] = segs[i];
        else if (ps[i] !== segs[i]) { ok = false; break; }
      }
      if (ok && (ps.includes("*") || i === segs.length) && (ps.includes("*") || ps.length === segs.length)) return p + " " + JSON.stringify(params);
    }
    return "no match";
  });
}
