function serviceDiscover(ops, names, addrs) {
  const reg = new Map();
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i], name = names[i], addr = addrs[i];
    if (op === 0) reg.set(name, addr);
    else if (op === 1) reg.delete(name);
    else out.push(reg.get(name) || "");
  }
  return out;
}
