function mergeConfig(defaults, overrides) {
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  function merge(a, b) {
    const out = { ...a };
    for (const [k, v] of Object.entries(b)) {
      if (v === null) delete out[k];
            else out[k] = v;
    }
    return out;
  }
  return JSON.stringify(merge(JSON.parse(defaults), JSON.parse(overrides)));
}
