class Ship {
  constructor(name, length) { this.name = name; this.length = length; this.hits = 0; }
  hit() { this.hits++; }
  isSunk() { return this.hits >= this.length; }
}
class Gameboard {
  constructor(size) { this.size = size; this.cells = new Map(); this.shots = new Set(); this.ships = []; }
  place(name, length, row, col, dir) {
    const coords = [];
    for (let i = 0; i < length; i++) {
      const r = dir === "v" ? row + i : row, c = dir === "h" ? col + i : col;
      if (r < 0 || c < 0 || r >= this.size || c >= this.size || this.cells.has(r + "," + c)) return false;
      coords.push(r + "," + c);
    }
    const ship = new Ship(name, length);
    for (const k of coords) this.cells.set(k, ship);
    this.ships.push(ship);
    return true;
  }
  receiveAttack(r, c) {
    const k = r + "," + c;
    if (r < 0 || c < 0 || r >= this.size || c >= this.size) return "invalid";
    if (this.shots.has(k) && !this.cells.has(k)) return "already";
    this.shots.add(k);
    const ship = this.cells.get(k);
    if (!ship) return "miss";
    ship.hit();
    if (!ship.isSunk()) return "hit";
    return this.ships.every((s) => s.isSunk()) ? "sunk " + ship.name + ", all sunk" : "sunk " + ship.name;
  }
}
function playBattleship(size, ships, attacks) {
  const board = new Gameboard(size);
  const out = [];
  for (const s of ships) {
    const [name, len, r, c, dir] = s.split(" ");
    out.push(board.place(name, Number(len), Number(r), Number(c), dir) ? "placed " + name : "cannot place " + name);
  }
  let over = false;
  for (const a of attacks) {
    if (over) { out.push("game over"); continue; }
    const [r, c] = a.split(" ").map(Number);
    const res = board.receiveAttack(r, c);
    out.push(res);
    if (res.endsWith("all sunk")) over = true;
  }
  return out;
}
