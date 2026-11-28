function lint(lines) {
  const out = [];
  lines.forEach((line, i) => {
    const n = i + 1;
    const code = line.split("//")[0];
    if (/(^|[^\w$])var\s/.test(code)) out.push(n + ":" + (code.search(/(^|[^\w$])var\s/) + (/^var/.test(code) ? 1 : 2)) + " no-var");
    const re = /[=!]=(?!=)/g;
    let m;
    while ((m = re.exec(code))) {
      if (m.index > 0 && /[=!<>]/.test(code[m.index - 1])) continue;
      out.push(n + ":" + (m.index + 1) + " eqeqeq");
    }
    if (/[ \t]+$/.test(line)) out.push(n + ":" + (line.search(/[ \t]+$/) + 1) + " no-trailing-spaces");
    if (line.length > 80) out.push(n + ":81 max-len");
  });
  return out;
}
