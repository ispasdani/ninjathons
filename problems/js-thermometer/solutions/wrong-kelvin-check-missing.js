class Temperature {
  static #ABSOLUTE_ZERO = -273.15;
  #celsius;
  constructor(c) { this.#celsius = c; }
  static isValid(c) { return c >= Temperature.#ABSOLUTE_ZERO; }
  get celsius() { return this.#celsius; }
  set celsius(v) { if (!Temperature.isValid(v)) throw new RangeError("below absolute zero"); this.#celsius = v; }
  get fahrenheit() { return this.#celsius * 9 / 5 + 32; }
  set fahrenheit(v) { this.celsius = (v - 32) * 5 / 9; }
  get kelvin() { return this.#celsius - Temperature.#ABSOLUTE_ZERO; }
  set kelvin(v) { this.#celsius = v + Temperature.#ABSOLUTE_ZERO; }
}
function runThermometer(ops) {
  const t = new Temperature(0);
  const names = { c: "celsius", f: "fahrenheit", k: "kelvin" };
  const out = [];
  for (const op of ops) {
    const [cmd, unit, value] = op.split(" ");
    if (cmd === "get") out.push(t[names[unit]].toFixed(2));
    else {
      try { t[names[unit]] = Number(value); } catch { out.push("error"); }
    }
  }
  return out;
}
