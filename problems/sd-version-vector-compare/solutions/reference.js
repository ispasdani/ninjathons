function compareVersions(a, b) {
  let allLe = true, allGe = true, strictLt = false, strictGt = false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] > b[i]) allLe = false;
    if (a[i] < b[i]) allGe = false;
    if (a[i] < b[i]) strictLt = true;
    if (a[i] > b[i]) strictGt = true;
  }
  if (a.every((x, i) => x === b[i])) return "equal";
  if (allLe && strictLt) return "before";
  if (allGe && strictGt) return "after";
  return "concurrent";
}
