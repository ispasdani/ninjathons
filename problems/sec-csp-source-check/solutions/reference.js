function cspSourceAllowed(source, allowed) {
  if (allowed.includes("*")) return true;
  return allowed.includes(source);
}
