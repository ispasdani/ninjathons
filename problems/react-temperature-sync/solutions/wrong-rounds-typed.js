function syncTemperature(events) {
  let scale = "c", temp = "";
  const out = [];
  const conv = (t, toF) => {
    const n = Number(t);
    if (t.trim() === "" || Number.isNaN(n)) return "";
    const r = toF ? n * 9 / 5 + 32 : (n - 32) * 5 / 9;
    return String(Math.round(r * 1000) / 1000);
  };
  for (const ev of events) {
    const i = ev.indexOf(" ");
    scale = ev.slice(0, i);
    temp = ev.slice(i + 1);
    const c = scale === "c" ? conv(conv(temp, true), false) : conv(temp, false);
    const f = scale === "f" ? temp : conv(temp, true);
    const n = Number(c);
    const verdict = c.trim() === "" || Number.isNaN(n) ? "-" : n >= 100 ? "boils" : "does not boil";
    out.push("C=" + c + " F=" + f + " " + verdict);
  }
  return out;
}
