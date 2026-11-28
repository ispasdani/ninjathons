function joinPaths(parts) {
  let absolute = false;
  const out = [];
  for (const p of parts) {
    if (p.startsWith("/")) { absolute = true; out.length = 0; }
    for (const seg of p.split("/")) {
      if (seg === "" || seg === ".") continue;
      if (seg === "..") { if (out.length && out[out.length - 1] !== "..") out.pop(); else if (!absolute) out.push(".."); }
      else out.push(seg);
    }
  }
  const body = out.join("/");
  return absolute ? "/" + body : body || ".";
}
