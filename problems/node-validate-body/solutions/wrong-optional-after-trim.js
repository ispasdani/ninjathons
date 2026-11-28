function validateBody(rulesJson, bodyJson) {
  const rules = JSON.parse(rulesJson);
  const body = JSON.parse(bodyJson);
  const errors = [];
  const clean = {};
  for (const [field, chain] of Object.entries(rules)) {
    let v = body[field];
    if (chain.includes("optional") && (v === undefined || v === null || String(v).trim() === "")) continue;
    v = v === undefined || v === null ? "" : String(v);
    let failed = false;
    for (const step of chain) {
      if (failed) break;
      const [op, arg] = step.split(":");
      if (op === "trim") v = String(v).trim();
      else if (op === "escape") v = String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
      else if (op === "lowercase") v = String(v).toLowerCase();
      else if (op === "notEmpty") { if (String(v) === "") { errors.push(field + ": must not be empty"); failed = true; } }
      else if (op === "isEmail") { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { errors.push(field + ": must be an email address"); failed = true; } }
      else if (op === "isLength") {
        const [min, max] = arg.split("-").map(Number);
        if (String(v).length < min || String(v).length > max) { errors.push(field + ": must be " + min + " to " + max + " characters"); failed = true; }
      }
      else if (op === "isInt") {
        const [min, max] = (arg ?? "").split("-").map((x) => (x === "" || x === undefined ? undefined : Number(x)));
        if (!/^-?\d+$/.test(String(v)) || (min !== undefined && Number(v) < min) || (max !== undefined && Number(v) > max)) { errors.push(field + ": must be a whole number" + (min !== undefined ? " from " + min + " to " + max : "")); failed = true; }
      }
      else if (op === "toInt") v = parseInt(String(v), 10);
    }
    if (!failed) clean[field] = v;
  }
  return errors.length ? ["errors", ...errors] : ["ok", JSON.stringify(clean)];
}
