function knnVote(trainX, trainY, query, k) {
  const dists = trainX.map((tx, i) => {
    let d = 0;
    for (let j = 0; j < query.length; j++) d += Math.abs(tx[j] - query[j]);
    return [d, i, trainY[i]];
  });
  dists.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const labels = dists.slice(0, k).map((t) => t[2]);
  const counts = new Map();
  for (const lab of labels) counts.set(lab, (counts.get(lab) || 0) + 1);
  let best = 0, pick = null;
  for (const [lab, c] of counts) {
    if (pick === null || c > best || (c === best && lab < pick)) {
      best = c;
      pick = lab;
    }
  }
  return pick;
}

