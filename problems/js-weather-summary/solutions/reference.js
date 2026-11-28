function weatherSummary(json) {
  const data = JSON.parse(json);
  const days = new Map();
  for (const h of data.hours) {
    const day = h.time.slice(0, 10);
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(h);
  }
  const toUnit = (c) => (data.units === "F" ? Math.round(c * 9 / 5 + 32) : Math.round(c));
  const out = [];
  for (const [day, hours] of days) {
    const temps = hours.map((h) => h.tempC);
    let line = day + ": " + toUnit(Math.min(...temps)) + "°" + data.units + " to " + toUnit(Math.max(...temps)) + "°" + data.units;
    const rainy = hours.find((h) => h.rainMm >= 0.5);
    line += rainy ? ", rain from " + rainy.time.slice(11, 16) : ", dry";
    const windy = Math.max(...hours.map((h) => h.windKph));
    if (windy >= 50) line += ", windy";
    out.push(line);
  }
  return out;
}
