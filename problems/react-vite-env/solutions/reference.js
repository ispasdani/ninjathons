function viteEnv(files, mode) {
  const order = [".env", ".env.local", ".env." + mode, ".env." + mode + ".local"];
  const byFile = {};
  for (const line of files) {
    const i = line.indexOf(":");
    const file = line.slice(0, i), rest = line.slice(i + 1);
    const eq = rest.indexOf("=");
    if (eq === -1) continue;
    const key = rest.slice(0, eq).trim();
    let value = rest.slice(eq + 1).trim();
    if (value.length >= 2 && ((value[0] === '"' && value.at(-1) === '"') || (value[0] === "'" && value.at(-1) === "'"))) value = value.slice(1, -1);
    (byFile[file] ??= []).push([key, value]);
  }
  const env = {};
  for (const f of order) for (const [k, v] of byFile[f] ?? []) if (k.startsWith("VITE_")) env[k] = v;
  const out = Object.keys(env).sort().map((k) => k + "=" + env[k]);
  out.push("MODE=" + mode, "DEV=" + (mode === "development"), "PROD=" + (mode === "production"));
  return out;
}
