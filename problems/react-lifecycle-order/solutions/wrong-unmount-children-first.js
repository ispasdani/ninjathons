function lifecycleLog(tree, events) {
  const children = {};
  let root = null;
  for (const line of tree) {
    const [name, par] = line.split(" ");
    if (par === "-") root = name;
    else (children[par] ??= []).push(name);
  }
  const out = [];
  let mounted = false;
  const mount = (n) => {
    out.push(n + ".constructor", n + ".render");
    for (const c of children[n] ?? []) mount(c);
    out.push(n + ".componentDidMount");
  };
  const update = (n) => {
    out.push(n + ".shouldComponentUpdate", n + ".render");
    for (const c of children[n] ?? []) update(c);
    out.push(n + ".componentDidUpdate");
  };
  const unmount = (n) => {
    for (const c of children[n] ?? []) unmount(c);
    out.push(n + ".componentWillUnmount");
  };
  const find = (n, target, path = []) => {
    if (n === target) return [...path, n];
    for (const c of children[n] ?? []) { const p = find(c, target, [...path, n]); if (p) return p; }
    return null;
  };
  for (const ev of events) {
    const [cmd, name] = ev.split(" ");
    if (cmd === "mount") { if (!mounted) { mount(root); mounted = true; } }
    else if (cmd === "setState") { if (mounted && find(root, name)) update(name); }
    else if (cmd === "unmount") { if (mounted) { unmount(root); mounted = false; } }
  }
  return out;
}
