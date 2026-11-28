const Gameboard = (() => {
  const make = () => Array(9).fill(".");
  return { make };
})();
function playTicTacToe(moves) {
  const cells = Gameboard.make();
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let player = "X";
  let result = "in progress";
  let ignored = 0;
  for (const m of moves) {
    if (result !== "in progress" || m < 0 || m > 8 || cells[m] !== ".") { ignored++; player = player === "X" ? "O" : "X"; continue; }
    cells[m] = player;
    if (lines.some(([a, b, c]) => cells[a] === player && cells[b] === player && cells[c] === player)) result = player + " wins";
    else if (!cells.includes(".")) result = "draw";
    player = player === "X" ? "O" : "X";
  }
  return result + " (" + ignored + " ignored)";
}
