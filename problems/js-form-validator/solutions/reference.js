function validateForm(schemaJson, valuesJson) {
  const schema = JSON.parse(schemaJson);
  const values = JSON.parse(valuesJson);
  const errors = {};
  for (const [field, rules] of Object.entries(schema)) {
    const raw = values[field];
    const v = raw === undefined || raw === null ? "" : String(raw);
    const msgs = [];
    if (v === "") {
      if (rules.required) msgs.push("is required");
    } else {
      if (rules.minLength !== undefined && v.length < rules.minLength) msgs.push("must be at least " + rules.minLength + " characters");
      if (rules.maxLength !== undefined && v.length > rules.maxLength) msgs.push("must be at most " + rules.maxLength + " characters");
      if (rules.pattern !== undefined && !new RegExp("^(?:" + rules.pattern + ")$").test(v)) msgs.push("has the wrong format");
      if (rules.min !== undefined || rules.max !== undefined) {
        const n = Number(v);
        if (Number.isNaN(n)) msgs.push("must be a number");
        else {
          if (rules.min !== undefined && n < rules.min) msgs.push("must be at least " + rules.min);
          if (rules.max !== undefined && n > rules.max) msgs.push("must be at most " + rules.max);
        }
      }
      if (rules.equals !== undefined && v !== String(values[rules.equals] ?? "")) msgs.push("must match " + rules.equals);
    }
    if (msgs.length) errors[field] = msgs;
  }
  return JSON.stringify(errors);
}
