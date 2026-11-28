function resolveRequire(from, request, files, packages) {
  const exists = new Set(files);
  const core = new Set(["fs", "path", "http", "os", "events", "crypto", "url", "util"]);
  if (request.startsWith("node:")) return core.has(request.slice(5)) ? request : "error: cannot find " + request;
  if (core.has(request)) return "node:" + request;
  const mains = new Map(packages.map((p) => { const i = p.indexOf("="); return [p.slice(0, i), p.slice(i + 1)]; }));
  const norm = (path) => {
    const out = [];
    for (const seg of path.split("/")) { if (!seg || seg === ".") continue; if (seg === "..") out.pop(); else out.push(seg); }
    return out.join("/");
  };
  const asFile = (p) => [p, p + ".js", p + ".json"].find((c) => exists.has(c));
  const asDir = (p) => {
    const main = mains.get(p);
    if (main !== undefined) { const m = norm(p + "/" + main); const f = asFile(m) ?? asFile(m + "/index"); if (f) return f; }
    return asFile(p + "/index");
  };
  const dir = from.split("/").slice(0, -1);
  if (request.startsWith("./") || request.startsWith("../") || request.startsWith("/")) {
    const target = norm(request.startsWith("/") ? request : dir.join("/") + "/" + request);
    return asDir(target) ?? asFile(target) ?? "error: cannot find " + request;
  }
  for (let i = dir.length; i >= 0; i--) {
    const base = norm(dir.slice(0, i).join("/") + "/node_modules/" + request);
    const found = asFile(base) ?? asDir(base);
    if (found) return found;
  }
  return "error: cannot find " + request;
}
