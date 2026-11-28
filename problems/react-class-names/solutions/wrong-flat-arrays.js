function classNames(argsJson) {
  const out = [];
  const walk = (v) => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") out.push(String(v));
    else if (Array.isArray(v)) v.forEach((x) => typeof x === "string" && x && out.push(x));
    else if (typeof v === "object") for (const [k, on] of Object.entries(v)) if (on) out.push(k);
  };
  JSON.parse(argsJson).forEach(walk);
  return out.join(" ");
}
