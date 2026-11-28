function httpResponse(status, headers, body) {
  const reasons = { 200: "OK", 201: "Created", 204: "No Content", 301: "Moved Permanently", 302: "Found", 304: "Not Modified", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 409: "Conflict", 500: "Internal Server Error" };
  const lines = ["HTTP/1.1 " + status + " " + (reasons[status] ?? "Unknown")];
  const seen = new Set();
  for (const h of headers) {
    const i = h.indexOf(":");
    const name = h.slice(0, i).trim().toLowerCase().replace(/(^|-)([a-z])/g, (_, d, c) => d + c.toUpperCase());
    if (name === "Content-Length") continue;
    seen.add(name);
    lines.push(name + ": " + h.slice(i + 1).trim());
  }
  const noBody = status === 204 || status === 304;
  if (!noBody) lines.push("Content-Length: " + new TextEncoder().encode(body).length);
  lines.push("");
  if (!noBody) lines.push(body);
  return lines;
}
