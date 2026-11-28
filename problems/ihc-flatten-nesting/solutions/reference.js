function flattenNesting(lines) {
  const stack = [];
  const blocks = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (line.endsWith("{")) {
      const sel = line.slice(0, -1).trim();
      const parent = stack.length ? stack[stack.length - 1].selector : null;
      let selector;
      if (parent === null) selector = sel;
      else if (sel.includes("&")) selector = sel.split("&").join(parent);
      else selector = parent + " " + sel;
      const block = { selector, decls: [] };
      blocks.push(block);
      stack.push(block);
    } else if (line === "}") {
      stack.pop();
    } else if (line) {
      stack[stack.length - 1].decls.push(line);
    }
  }
  return blocks.filter((b) => b.decls.length).map((b) => b.selector + " { " + b.decls.join(" ") + " }");
}
