function pickPaths(json, paths) {
  const data = JSON.parse(json);
  return paths.map((path) => {
    const parts = [];
    const re = /([^.[\]]+)|\[(\d+)\]/g;
    let m;
    while ((m = re.exec(path))) parts.push(m[1] !== undefined ? m[1] : Number(m[2]));
    let cur = data;
    for (const p of parts) {
      if (cur === undefined || cur === null) return "undefined";
      cur = cur[p];
    }
    return JSON.stringify(cur);
  });
}
