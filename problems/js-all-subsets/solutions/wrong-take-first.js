function allSubsets(items) {
  const out = [];
  function build(i, chosen) {
    if (i === items.length) {
      out.push(chosen.join(","));
      return;
    }
    chosen.push(items[i]);
    build(i + 1, chosen);
    chosen.pop();
    build(i + 1, chosen);
  }
  build(0, []);
  return out;
}
