function auditPage(elements) {
  const parsed = elements.map((line) => {
    const [tag, attrText, text = ""] = line.split("|");
    const attrs = {};
    if (attrText) for (const pair of attrText.split(";")) {
      const i = pair.indexOf("=");
      if (i === -1) attrs[pair] = "";
      else attrs[pair.slice(0, i)] = pair.slice(i + 1);
    }
    return { tag, attrs, text };
  });
  const labelled = new Set(parsed.filter((e) => e.tag === "label" && e.attrs.for).map((e) => e.attrs.for));
  const idCount = {};
  for (const e of parsed) if (e.attrs.id) idCount[e.attrs.id] = (idCount[e.attrs.id] ?? 0) + 1;
  const out = [];
  let lastHeading = 0;
  parsed.forEach((e, i) => {
    const n = i + 1;
    const name = (e.attrs["aria-label"] ?? "").trim() || e.text.trim();
    if (e.tag === "img" && !("alt" in e.attrs)) out.push(n + " img-alt");
    if ((e.tag === "button" || e.tag === "a") && !name) out.push(n + " name");
    if ((e.tag === "input" || e.tag === "select" || e.tag === "textarea") && !["hidden", "submit", "button"].includes(e.attrs.type)) {
      if (!(e.attrs.id && labelled.has(e.attrs.id)) && !(e.attrs["aria-label"] ?? "").trim()) out.push(n + " label");
    }
    const h = /^h([1-6])$/.exec(e.tag);
    if (h) {
      const level = Number(h[1]);
      if (level > lastHeading + 1) out.push(n + " heading-order");
      lastHeading = level;
    }
    if (e.attrs.id && idCount[e.attrs.id] > 1) out.push(n + " duplicate-id");
    if (e.attrs.tabindex !== undefined && Number(e.attrs.tabindex) > 0) out.push(n + " tabindex");
  });
  return out;
}
