function isAbsoluteUrl(url) {
  const u = url.trim();
  return u.startsWith("http://") || u.startsWith("https://");
}
