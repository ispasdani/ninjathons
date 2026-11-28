function loadConfig(schema, env) {
  const vars = {};
  for (const line of env) { const i = line.indexOf("="); if (i > 0) vars[line.slice(0, i)] = line.slice(i + 1); }
  const errors = [];
  const config = {};
  for (const rule of schema) {
    const [name, type, ...opts] = rule.split(" ");
    const req = opts.includes("required");
    const defOpt = opts.find((o) => o.startsWith("default="));
    let raw = vars[name];
    if (raw === undefined || raw === "") {
      if (defOpt) raw = defOpt.slice(8);
      else if (req) { errors.push(name + " is required"); continue; }
      else continue;
    }
    if (type === "int") {
      if (!/^-?\d+$/.test(raw)) { errors.push(name + " must be an integer"); continue; }
      config[name] = Number(raw);
    } else if (type === "port") {
      if (!/^\d+$/.test(raw) || Number(raw) < 1 || Number(raw) > 65535) { errors.push(name + " must be a port (1-65535)"); continue; }
      config[name] = Number(raw);
    } else if (type === "bool") {
      const v = raw.toLowerCase();
      if (["true", "1", "yes"].includes(v)) config[name] = true;
      else if (["false", "0", "no"].includes(v)) config[name] = false;
      else { errors.push(name + " must be true or false"); continue; }
    } else if (type === "url") {
      let ok = false;
      try { const u = new URL(raw); ok = u.protocol.length > 1 && u.host !== ""; } catch {}
      if (!ok) { errors.push(name + " must be a URL"); continue; }
      config[name] = raw;
    } else if (type.startsWith("enum:")) {
      const values = type.slice(5).split(",");
      if (!values.includes(raw)) { errors.push(name + " must be one of " + values.join(", ")); continue; }
      config[name] = raw;
    } else config[name] = raw;
  }
  return errors.length ? errors.slice(0, 1) : ["ok " + JSON.stringify(config)];
}
