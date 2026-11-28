function parseQuery(query) {
  const out = {};
  const q = query.startsWith("?") ? query.slice(1) : query;
  if (!q) return "{}";
  for (const part of q.split("&")) {
    if (!part) continue;
    const i = part.indexOf("=");
    const rawKey = i === -1 ? part : part.slice(0, i);
    const rawVal = i === -1 ? "" : part.slice(i + 1);
    const dec = (s) => { try { return decodeURIComponent(s.replace(/\+/g, " ")); } catch { return s; } };
    const key = dec(rawKey), value = dec(rawVal);
    const m = /^([^[\]]+)((?:\[[^[\]]*\])*)$/.exec(key);
    if (!m || !m[2]) {
      if (key in out) out[key] = Array.isArray(out[key]) ? [...out[key], value] : [out[key], value];
      else out[key] = value;
      continue;
    }
    const path = [m[1], ...[...m[2].matchAll(/\[([^[\]]*)\]/g)].map((x) => x[1])];
    let cur = out;
    for (let j = 0; j < path.length - 1; j++) {
      const k = path[j], next = path[j + 1];
      if (k === "") break;
      if (typeof cur[k] !== "object" || cur[k] === null) cur[k] = next === "" ? [] : {};
      cur = cur[k];
    }
    const last = path[path.length - 1];
    if (last === "" && Array.isArray(cur)) cur.push(value);
    else if (last !== "") cur[last] = value;
  }
  return JSON.stringify(out);
}
