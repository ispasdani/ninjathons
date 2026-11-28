function buttonClass(propsJson) {
  const { variant = "primary", size = "md", disabled = false, fullWidth = false, className } = JSON.parse(propsJson);
  const classes = ["btn", "btn-" + variant, "btn-" + size];
  if (disabled) classes.push("is-disabled");
  if (fullWidth) classes.push("btn-block");
  if (className) classes.push(className);
  return classes.join(" ");
}
