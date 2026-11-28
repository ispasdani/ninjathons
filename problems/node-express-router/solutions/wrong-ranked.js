function routeRequests(routes, requests) {
  const compiled = routes.map((r) => {
    const [method, path, name] = r.split(" ");
    const keys = [];
    const re = new RegExp("^" + path.split("/").map((seg) => {
      if (seg.startsWith(":")) { const opt = seg.endsWith("?"); keys.push(seg.slice(1).replace("?", "")); return opt ? "(?:/([^/]+))?" : "/([^/]+)"; }
      if (seg === "*") { keys.push("0"); return "/(.*)"; }
      return seg ? "/" + seg.replace(/[.+^$()|[\]\\]/g, "\\$&") : "";
    }).join("").replace(/^$/, "/?") + "/?$", "i");
    return { method, re, keys, name };
  });
  compiled.sort((a, b) => b.keys.length === a.keys.length ? 0 : a.keys.length - b.keys.length);
  return requests.map((req) => {
    const [method, url] = req.split(" ");
    const path = url.split("?")[0];
    let pathMatched = false;
    for (const r of compiled) {
      const m = r.re.exec(path);
      if (!m) continue;
      pathMatched = true;
      if (r.method !== "ALL" && r.method !== method && !(r.method === "GET" && method === "HEAD")) continue;
      const params = {};
      r.keys.forEach((k, i) => { if (m[i + 1] !== undefined) params[k] = decodeURIComponent(m[i + 1]); });
      return r.name + " " + JSON.stringify(params);
    }
    return "404 Cannot " + method + " " + path;
  });
}
