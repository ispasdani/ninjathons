function renderTemplate(template, dataJson) {
  const data = JSON.parse(dataJson);
  const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const lookup = (stack, name) => {
    if (name === ".") return stack[stack.length - 1];
    const parts = name.split(".");
    for (let i = stack.length - 1; i >= stack.length - 1; i--) {
      const ctx = stack[i];
      if (ctx !== null && typeof ctx === "object" && parts[0] in ctx) {
        let v = ctx;
        for (const p of parts) v = v == null ? undefined : v[p];
        return v;
      }
    }
    return undefined;
  };
  const truthy = (v) => !(v === undefined || v === null || v === false || v === "" || v === 0 || (Array.isArray(v) && v.length === 0));
  const render = (tpl, stack) => {
    let out = "", i = 0;
    while (i < tpl.length) {
      const open = tpl.indexOf("{{", i);
      if (open === -1) { out += tpl.slice(i); break; }
      out += tpl.slice(i, open);
      if (tpl.startsWith("{{{", open)) {
        const close = tpl.indexOf("}}}", open);
        const v = lookup(stack, tpl.slice(open + 3, close).trim());
        out += v === undefined || v === null ? "" : String(v);
        i = close + 3;
        continue;
      }
      const close = tpl.indexOf("}}", open);
      const tag = tpl.slice(open + 2, close).trim();
      i = close + 2;
      if (tag[0] === "#" || tag[0] === "^") {
        const name = tag.slice(1).trim();
        let depth = 1, j = i, end = -1;
        const re = /{{\s*([#^/])\s*([\w.]+)\s*}}/g;
        re.lastIndex = i;
        let m;
        while ((m = re.exec(tpl))) {
          if (m[2] !== name) continue;
          if (m[1] === "/") { depth--; if (depth === 0) { end = m.index; j = re.lastIndex; break; } }
          else depth++;
        }
        const inner = tpl.slice(i, end);
        const v = lookup(stack, name);
        if (tag[0] === "^") { if (!truthy(v)) out += render(inner, stack); }
        else if (Array.isArray(v)) for (const item of v) out += render(inner, [...stack, item]);
        else if (truthy(v)) out += render(inner, typeof v === "object" ? [...stack, v] : stack);
        i = j;
        continue;
      }
      const v = lookup(stack, tag);
      out += v === undefined || v === null ? "" : esc(v);
    }
    return out;
  };
  return render(template, [data]);
}
