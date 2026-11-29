function permuteTasks(tasks) {
  const out = [];
  const used = tasks.map(() => false);
  const path = [];
  function bt() {
    if (path.length === tasks.length) {
      out.push(path.join(","));
      return;
    }
    for (let i = 0; i < tasks.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(tasks[i]);
      bt();
      path.pop();
      used[i] = false;
    }
  }
  bt();
  return out.sort();
}
