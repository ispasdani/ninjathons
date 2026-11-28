function checkProps(component, schemaJson, propsJson) {
  const schema = JSON.parse(schemaJson);
  const props = JSON.parse(propsJson);
  const typeOf = (v) => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);
  const describe = (t) => (t.startsWith("oneOf:") ? "one of [" + t.slice(6).split("|").join(", ") + "]" : t.startsWith("arrayOf:") ? "an array of " + t.slice(8) : t);
  const warnings = [];
  for (const [name, rule] of Object.entries(schema)) {
    const required = rule.endsWith("!");
    const type = required ? rule.slice(0, -1) : rule;
    const value = props[name];
    if (value === undefined || value === null) {
      if (required) warnings.push("Warning: The prop `" + name + "` is marked as required in `" + component + "`, but its value is `" + (value === null ? "null" : "undefined") + "`.");
      continue;
    }
    let ok;
    if (type.startsWith("oneOf:")) ok = type.slice(6).split("|").includes(String(value));
    else if (type.startsWith("arrayOf:")) ok = Array.isArray(value) && value.every((x) => typeOf(x) === type.slice(8));
    else ok = typeOf(value) === type;
    if (!ok) warnings.push("Warning: Invalid prop `" + name + "` of type `" + typeOf(value) + "` supplied to `" + component + "`, expected " + describe(type) + ".");
  }
  for (const name of Object.keys(props)) if (!(name in schema) && name !== "children" && name !== "key") warnings.push("Warning: Unknown prop `" + name + "` on `" + component + "`.");
  return warnings;
}
