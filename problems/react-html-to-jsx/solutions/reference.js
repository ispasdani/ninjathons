function htmlToJsx(html) {
  const rename = { class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength", colspan: "colSpan", rowspan: "rowSpan", autocomplete: "autoComplete", autofocus: "autoFocus" };
  const voids = new Set(["br", "hr", "img", "input", "meta", "link"]);
  const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  return html
    .replace(/<!--([\s\S]*?)-->/g, (_, c) => "{/*" + c + "*/}")
    .replace(/<([a-z][a-z0-9]*)((?:\s+[a-z-]+(?:="[^"]*")?)*)\s*(\/?)>/g, (_, tag, attrs, slash) => {
      const parts = [];
      const re = /([a-z-]+)(?:="([^"]*)")?/g;
      let m;
      while ((m = re.exec(attrs))) {
        let [, name, value] = m;
        if (name === "style" && value !== undefined) {
          const decls = value.split(";").map((d) => d.trim()).filter(Boolean).map((d) => {
            const i = d.indexOf(":");
            return camel(d.slice(0, i).trim()) + ": " + JSON.stringify(d.slice(i + 1).trim());
          });
          parts.push("style={{ " + decls.join(", ") + " }}");
          continue;
        }
        if (name.startsWith("on")) name = "on" + name[2].toUpperCase() + name.slice(3);
        else if (!name.startsWith("data-") && !name.startsWith("aria-")) name = rename[name] ?? name;
        parts.push(value === undefined ? name : name + '="' + value + '"');
      }
      const open = "<" + tag + (parts.length ? " " + parts.join(" ") : "");
      return voids.has(tag) || slash ? open + " />" : open + ">";
    });
}
