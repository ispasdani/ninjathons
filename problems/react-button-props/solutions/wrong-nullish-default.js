function buttonClass(propsJson) {
  const p = JSON.parse(propsJson);
  const variant = p.variant ?? "primary", size = p.size ?? "md", disabled = p.disabled ?? false, fullWidth = p.fullWidth ?? false, className = p.className;
  const classes = ["btn", "btn-" + variant, "btn-" + size];
  if (fullWidth) classes.push("btn-block");
  if (disabled) classes.push("is-disabled");
  if (className) classes.push(className);
  return classes.join(" ");
}
