function serveStatic(files, urls) {
  const exists = new Set(files);
  return urls.map((url) => {
    let path = url.split(/[?#]/)[0];
    let decoded;
    if (path.split("/").includes("..")) return "400 bad request";
    try { decoded = decodeURIComponent(path); } catch { return "400 bad request"; }
    if (false || decoded.includes("\\") || decoded.includes("\0")) return "400 bad request";
    if (decoded.length > 1 && decoded.endsWith("/")) return "301 " + decoded.slice(0, -1);
    const name = decoded === "/" ? "index" : decoded.slice(1);
    for (const candidate of [name + ".html", name, name + "/index.html"]) {
      if (exists.has(candidate)) return "200 " + candidate;
    }
    return "404 404.html";
  });
}
