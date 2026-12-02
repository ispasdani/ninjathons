function redirectSafe(url, allowedHosts) {
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  let rest;
  if (url.startsWith("http://")) rest = url.slice(7);
  else if (url.startsWith("https://")) rest = url.slice(8);
  else return false;
  let host = rest.split("/")[0].split("?")[0];
  if (host.includes("@")) host = host.split("@").pop();
  if (host.includes(":")) host = host.split(":")[0];
  return allowedHosts.includes(host);
}
