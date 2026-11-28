function corsCheck(allowedOrigins, allowedMethods, allowedHeaders, credentials, requests) {
  const originOk = (o) => allowedOrigins.includes("*") || allowedOrigins.includes(o);
  return requests.map((req) => {
    const [kind, origin, method, headers] = req.split(" ");
    const hdrs = headers && headers !== "-" ? headers.toLowerCase().split(",") : [];
    const allowOriginValue = allowedOrigins.includes("*") && !credentials ? "*" : origin;
    if (!originOk(origin)) return "no CORS headers (blocked)";
    if (kind === "preflight") {
      if (!allowedMethods.includes(method)) return "preflight fails: method " + method + " not allowed";
      const bad = hdrs.find((h) => !allowedHeaders.map((x) => x.toLowerCase()).includes(h));
      if (bad) return "preflight fails: header " + bad + " not allowed";
      return "204 Access-Control-Allow-Origin: " + allowOriginValue + (credentials ? ", Access-Control-Allow-Credentials: true" : "") + ", Access-Control-Allow-Methods: " + allowedMethods.join(",") + (hdrs.length ? ", Access-Control-Allow-Headers: " + hdrs.join(",") : "") + (allowOriginValue !== "*" ? ", Vary: Origin" : "");
    }
    return "Access-Control-Allow-Origin: " + allowOriginValue + (credentials ? ", Access-Control-Allow-Credentials: true" : "") + (allowOriginValue !== "*" ? ", Vary: Origin" : "");
  });
}
