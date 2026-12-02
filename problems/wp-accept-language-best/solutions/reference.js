function bestLanguage(header, available) {
  const set = new Set(available.map((a) => a.toLowerCase()));
  const map = Object.fromEntries(available.map((a) => [a.toLowerCase(), a]));
  for (const part of header.split(",")) {
    const tag = part.trim().split(";")[0].trim();
    if (!tag) continue;
    const low = tag.toLowerCase();
    if (set.has(low)) return map[low];
  }
  return "";
}
