function knnRegress(trainX, trainY, query, k) {
  const dists = trainX.map((tx, i) => {
    let d = 0;
    for (let j = 0; j < query.length; j++) d += Math.abs(tx[j] - query[j]);
    return [d, i, trainY[i]];
  });
  dists.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const vals = dists.slice(0, k).map((t) => t[2]);
  return Math.floor(vals.reduce((a, b) => a + b, 0) / k);
}

