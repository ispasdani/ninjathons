function checkUploads(uploads, maxBytes, quotaBytes) {
  const allowed = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", pdf: "application/pdf", txt: "text/plain" };
  const stored = new Map();
  const used = new Map();
  const out = [];
  for (const u of uploads) {
    const [folder, original, mime, sizeText] = u.split("|");
    const size = Number(sizeText);
    const base = original.split(/[\\/]/).pop();
    let safe = base.normalize("NFKD").replace(/[^\w.\- ]/g, "").replace(/\s+/g, "-").replace(/^[.-]+/, "");
    const dot = safe.lastIndexOf(".");
    const ext = dot > 0 ? safe.slice(dot + 1).toLowerCase() : "";
    let stem = dot > 0 ? safe.slice(0, dot) : safe;
    if (!stem) { out.push("rejected " + original + ": bad name"); continue; }
    if (!allowed[ext]) { out.push("rejected " + original + ": type not allowed"); continue; }
    if (allowed[ext] !== mime) { out.push("rejected " + original + ": type mismatch"); continue; }
    if (size > maxBytes) { out.push("rejected " + original + ": too large"); continue; }
    if ((used.get(folder) ?? 0) + size > quotaBytes) { out.push("rejected " + original + ": quota exceeded"); continue; }
    const names = stored.get(folder) ?? new Set();
    let name = stem + "." + ext, n = 1;
    while (names.has(name.toLowerCase())) name = stem + "-" + n++ + "." + ext;
    names.add(name.toLowerCase());
    stored.set(folder, names);
    used.set(folder, (used.get(folder) ?? 0) + size);
    out.push("saved " + folder + "/" + name);
  }
  return out;
}
