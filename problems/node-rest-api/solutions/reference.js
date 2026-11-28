function notesApi(requests) {
  const notes = new Map();
  let nextId = 1;
  const out = [];
  const valid = (b, partial) => {
    if (b === null || typeof b !== "object" || Array.isArray(b)) return "body must be a JSON object";
    for (const k of Object.keys(b)) if (k !== "title" && k !== "body") return "unknown field " + k;
    if (!partial || "title" in b) { if (typeof b.title !== "string" || !b.title.trim()) return "title is required"; if (b.title.length > 100) return "title is too long"; }
    if ("body" in b && typeof b.body !== "string") return "body must be a string";
    return null;
  };
  for (const req of requests) {
    const sp = req.indexOf(" "), sp2 = req.indexOf(" ", sp + 1);
    const method = req.slice(0, sp);
    const path = sp2 === -1 ? req.slice(sp + 1) : req.slice(sp + 1, sp2);
    const rawBody = sp2 === -1 ? undefined : req.slice(sp2 + 1);
    const seg = path.split("?")[0].split("/").filter(Boolean);
    if (seg[0] !== "notes" || seg.length > 2) { out.push("404"); continue; }
    let body;
    if (rawBody !== undefined) { try { body = JSON.parse(rawBody); } catch { out.push("400 invalid JSON"); continue; } }
    if (seg.length === 1) {
      if (method === "GET") out.push("200 [" + [...notes.values()].map((n) => n.id + ":" + n.title).join(",") + "]");
      else if (method === "POST") {
        const err = valid(body, false);
        if (err) { out.push("422 " + err); continue; }
        if ([...notes.values()].some((n) => n.title === body.title.trim())) { out.push("409 title already used"); continue; }
        notes.set(nextId, { id: nextId, title: body.title.trim(), body: body.body ?? "" });
        out.push("201 Location: /notes/" + nextId++);
      } else out.push("405 Allow: GET, POST");
      continue;
    }
    const id = Number(seg[1]);
    const note = Number.isInteger(id) ? notes.get(id) : undefined;
    if (!["GET", "PUT", "PATCH", "DELETE"].includes(method)) { out.push("405 Allow: GET, PUT, PATCH, DELETE"); continue; }
    if (!note) { out.push("404"); continue; }
    if (method === "GET") out.push("200 " + note.id + ":" + note.title + ":" + note.body);
    else if (method === "DELETE") { notes.delete(id); out.push("204"); }
    else {
      const err = valid(body, method === "PATCH");
      if (err) { out.push("422 " + err); continue; }
      const title = "title" in body ? body.title.trim() : note.title;
      if ([...notes.values()].some((n) => n.id !== id && n.title === title)) { out.push("409 title already used"); continue; }
      note.title = title;
      note.body = method === "PUT" ? body.body ?? "" : "body" in body ? body.body : note.body;
      out.push("200 " + note.id + ":" + note.title + ":" + note.body);
    }
  }
  return out;
}
