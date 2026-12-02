function parseBasicAuth(header) {
  if (!header.startsWith("Basic ")) return ["", ""];
  const rest = header.slice(6);
  const colon = rest.indexOf(":");
  if (colon < 0) return ["", ""];
  return [rest.slice(0, colon), rest.slice(colon + 1)];
}
