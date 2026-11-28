function memoryGame(clicks) {
  let clicked = new Set();
  let score = 0, best = 0;
  const out = [];
  for (const id of clicks) {
    if (id === "reset") { clicked = new Set(); score = 0; best = 0; out.push("score 0 best " + best); continue; }
    if (clicked.has(id)) {
      out.push("game over: " + id + " twice, score " + score + " best " + best);
      clicked = new Set();
      score = 0;
      continue;
    }
    clicked.add(id);
    score++;
    best = Math.max(best, score);
    out.push(score === 12 ? "you win! score 12 best " + best : "score " + score + " best " + best);
    if (score === 12) { clicked = new Set(); score = 0; }
  }
  return out;
}
