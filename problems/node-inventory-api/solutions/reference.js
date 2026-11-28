function inventoryApi(requests) {
  const cats = new Map(), items = new Map();
  let nextCat = 1, nextItem = 1;
  const out = [];
  for (const req of requests) {
    const sp = req.indexOf(" ");
    const sp2 = req.indexOf(" ", sp + 1);
    const method = req.slice(0, sp);
    const path = sp2 === -1 ? req.slice(sp + 1) : req.slice(sp + 1, sp2);
    const body = sp2 === -1 ? {} : JSON.parse(req.slice(sp2 + 1));
    const seg = path.split("/").filter(Boolean);
    const id = Number(seg[1]);
    if (seg[0] === "categories") {
      if (method === "GET" && seg.length === 1) out.push("200 " + ([...cats.values()].map((c) => c.name + "(" + [...items.values()].filter((i) => i.categoryId === c.id).length + ")").join(", ") || "-"));
      else if (method === "POST" && seg.length === 1) {
        const name = typeof body.name === "string" ? body.name.trim() : "";
        if (!name) out.push("400 name is required");
        else if ([...cats.values()].some((c) => c.name.toLowerCase() === name.toLowerCase())) out.push("409 category exists");
        else { cats.set(nextCat, { id: nextCat, name }); out.push("201 /categories/" + nextCat++); }
      } else if (method === "DELETE" && seg.length === 2) {
        if (!cats.has(id)) out.push("404 no such category");
        else if ([...items.values()].some((i) => i.categoryId === id)) out.push("409 category has items");
        else { cats.delete(id); out.push("204"); }
      } else if (method === "GET" && seg.length === 3 && seg[2] === "items") {
        if (!cats.has(id)) out.push("404 no such category");
        else out.push("200 " + ([...items.values()].filter((i) => i.categoryId === id).sort((a, b) => a.name.localeCompare(b.name, "en")).map((i) => i.name + " x" + i.qty).join(", ") || "-"));
      } else out.push("405 method not allowed");
    } else if (seg[0] === "items") {
      if (method === "POST" && seg.length === 1) {
        const name = typeof body.name === "string" ? body.name.trim() : "";
        if (!name) { out.push("400 name is required"); continue; }
        if (!Number.isInteger(body.qty) || body.qty < 0) { out.push("400 qty must be a whole number from 0"); continue; }
        if (!cats.has(body.categoryId)) { out.push("400 unknown category"); continue; }
        items.set(nextItem, { id: nextItem, name, qty: body.qty, categoryId: body.categoryId });
        out.push("201 /items/" + nextItem++);
      } else if (method === "PATCH" && seg.length === 2) {
        const it = items.get(id);
        if (!it) { out.push("404 no such item"); continue; }
        if (body.qty !== undefined && (!Number.isInteger(body.qty) || body.qty < 0)) { out.push("400 qty must be a whole number from 0"); continue; }
        if (body.categoryId !== undefined && !cats.has(body.categoryId)) { out.push("400 unknown category"); continue; }
        if (body.qty !== undefined) it.qty = body.qty;
        if (body.categoryId !== undefined) it.categoryId = body.categoryId;
        out.push("200 " + it.name + " x" + it.qty);
      } else if (method === "DELETE" && seg.length === 2) {
        out.push(items.delete(id) ? "204" : "404 no such item");
      } else out.push("405 method not allowed");
    } else out.push("404 not found");
  }
  return out;
}
