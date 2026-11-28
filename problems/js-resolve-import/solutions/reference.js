function resolveImport(from, spec, files) {
  const exists = new Set(files);
  let base;
  if (spec.startsWith("@/")) base = "src/" + spec.slice(2);
  else if (spec.startsWith("./") || spec.startsWith("../")) {
    const dir = from.split("/").slice(0, -1);
    for (const part of spec.split("/")) {
      if (part === ".") continue;
      if (part === "..") { if (!dir.length) return "error"; dir.pop(); }
      else dir.push(part);
    }
    base = dir.join("/");
  } else {
    base = "node_modules/" + spec + "/index.js";
    return exists.has(base) ? base : "error";
  }
  for (const c of [base, base + ".js", base + "/index.js"]) if (exists.has(c)) return c;
  return "error";
}
