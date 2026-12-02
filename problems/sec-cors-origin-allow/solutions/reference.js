function corsAllow(origin, allowed) {
  if (allowed.includes("*")) return true;
  return allowed.includes(origin);
}
