function allSubsets(items) {
  const out = [];
  function build(i, chosen) {
    if (i === items.length) {
      out.push(chosen.join(","));
      return;
    }
    build(i + 1, chosen);
    chosen.push(items[i]);
    build(i + 1, chosen);
    chosen.pop();
  }
  build(0, []);
  return out;
}
