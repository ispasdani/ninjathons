function lookupChain(objects, queries) {
  const table = {};
  for (const line of objects) {
    const [name, parent, props] = line.split(" ");
    const own = {};
    if (props && props !== "-") {
      for (const pair of props.split(",")) {
        const [k, v] = pair.split("=");
        own[k] = v;
      }
    }
    table[name] = { parent, own };
  }
  return queries.map((q) => {
    const [start, prop] = q.split(".");
    let cur = start;
    let steps = 0;
    while (cur !== "null") {
      const obj = table[cur];
      if (Object.prototype.hasOwnProperty.call(obj.own, prop)) var found = obj.own[prop] + " (" + (steps === 0 ? "own" : "from " + cur) + ")";
      cur = obj.parent;
      steps++;
    }
    return found ?? "undefined";
  });
}
